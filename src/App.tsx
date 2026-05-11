import { useState, useEffect, useMemo, useCallback } from 'react';
import { VirtualTable } from './components/VirtualTable';
import { ColumnConfigPanel } from './components/ColumnConfigPanel';
import { Toolbar } from './components/Toolbar';
import { generateMockData } from './utils/mockData';
import { exportToCSV } from './utils/csvExport';
import { saveAppState, loadAppState } from './utils/storage';
import { CustomerData, ColumnFixedPosition } from './types';
import './index.css';

const TOTAL_ROWS = 100000;

export default function App() {
  const [allData, setAllData] = useState<CustomerData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [appState, setAppState] = useState(() => loadAppState());

  const currentView = useMemo(
    () => appState.views.find(v => v.id === appState.currentViewId),
    [appState.views, appState.currentViewId]
  );

  const currentColumns = currentView?.columns || [];

  useEffect(() => {
    const timer = setTimeout(() => {
      const data = generateMockData(TOTAL_ROWS);
      setAllData(data);
      setIsLoading(false);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  const filteredData = useMemo(() => {
    if (!appState.filters.searchText && !appState.filters.statusFilter && 
        !appState.filters.industryFilter && !appState.filters.customerTypeFilter) {
      return allData;
    }

    const searchLower = appState.filters.searchText.toLowerCase();

    return allData.filter(row => {
      if (searchLower) {
        const matchSearch = 
          row.customerName.toLowerCase().includes(searchLower) ||
          row.contactName.toLowerCase().includes(searchLower) ||
          row.phone.includes(searchLower) ||
          row.email.toLowerCase().includes(searchLower) ||
          row.id.toLowerCase().includes(searchLower);
        if (!matchSearch) return false;
      }

      if (appState.filters.statusFilter && row.status !== appState.filters.statusFilter) {
        return false;
      }

      if (appState.filters.industryFilter && row.industry !== appState.filters.industryFilter) {
        return false;
      }

      if (appState.filters.customerTypeFilter && row.customerType !== appState.filters.customerTypeFilter) {
        return false;
      }

      return true;
    });
  }, [allData, appState.filters]);

  const handleFiltersChange = useCallback((newFilters: typeof appState.filters) => {
    setAppState(prev => ({ ...prev, filters: newFilters }));
  }, []);

  const handleColumnResize = useCallback((field: string, width: number) => {
    setAppState(prev => {
      const updatedViews = prev.views.map(view => {
        if (view.id === prev.currentViewId) {
          return {
            ...view,
            columns: view.columns.map(col =>
              col.field === field ? { ...col, width } : col
            ),
          };
        }
        return view;
      });
      return { ...prev, views: updatedViews };
    });
  }, []);

  const handleColumnOrderChange = useCallback((sourceField: string, targetField: string) => {
    setAppState(prev => {
      const updatedViews = prev.views.map(view => {
        if (view.id === prev.currentViewId) {
          const columns = [...view.columns];
          const sourceIdx = columns.findIndex(c => c.field === sourceField);
          const targetIdx = columns.findIndex(c => c.field === targetField);

          if (sourceIdx === -1 || targetIdx === -1) return view;

          const [removed] = columns.splice(sourceIdx, 1);
          columns.splice(targetIdx, 0, removed);

          const reorderedColumns = columns.map((col, idx) => ({ ...col, order: idx }));

          return { ...view, columns: reorderedColumns };
        }
        return view;
      });
      return { ...prev, views: updatedViews };
    });
  }, []);

  const handleColumnVisibilityChange = useCallback((field: string, visible: boolean) => {
    setAppState(prev => {
      const updatedViews = prev.views.map(view => {
        if (view.id === prev.currentViewId) {
          return {
            ...view,
            columns: view.columns.map(col =>
              col.field === field ? { ...col, visible } : col
            ),
          };
        }
        return view;
      });
      return { ...prev, views: updatedViews };
    });
  }, []);

  const handleColumnFixedChange = useCallback((field: string, fixed: ColumnFixedPosition) => {
    setAppState(prev => {
      const updatedViews = prev.views.map(view => {
        if (view.id === prev.currentViewId) {
          return {
            ...view,
            columns: view.columns.map(col =>
              col.field === field ? { ...col, fixed } : col
            ),
          };
        }
        return view;
      });
      return { ...prev, views: updatedViews };
    });
  }, []);

  const handleViewChange = useCallback((viewId: string) => {
    setAppState(prev => ({ ...prev, currentViewId: viewId }));
  }, []);

  const handleSaveCurrentView = useCallback(() => {
    alert('当前视图已保存到 localStorage');
  }, []);

  const handleSaveAsNewView = useCallback((name: string) => {
    const newViewId = `view_${Date.now()}`;
    
    setAppState(prev => {
      const currentViewConfig = prev.views.find(v => v.id === prev.currentViewId);
      if (!currentViewConfig) return prev;

      const newView = {
        id: newViewId,
        name,
        columns: currentViewConfig.columns.map(col => ({ ...col })),
      };

      return {
        ...prev,
        currentViewId: newViewId,
        views: [...prev.views, newView],
      };
    });

    alert(`视图 \"${name}\" 已创建`);
  }, []);

  const handleDeleteView = useCallback((viewId: string) => {
    setAppState(prev => {
      if (prev.views.length <= 1) return prev;
      
      const remainingViews = prev.views.filter(v => v.id !== viewId);
      const newCurrentViewId = prev.currentViewId === viewId 
        ? remainingViews[0].id 
        : prev.currentViewId;

      return {
        ...prev,
        currentViewId: newCurrentViewId,
        views: remainingViews,
      };
    });
  }, []);

  const handleExportCSV = useCallback(() => {
    exportToCSV(filteredData, currentColumns, 1000);
  }, [filteredData, currentColumns]);

  if (isLoading) {
    return (
      <div className="app-container">
        <div className="loading-spinner" style={{ flex: 1 }}>
          <div className="spinner" />
          <p>正在生成 100,000 条客户数据...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>客户数据管理系统</h1>
        <span style={{ fontSize: '14px', color: '#666' }}>
          大数据可配置列表格演示
        </span>
      </header>

      <Toolbar
        filters={appState.filters}
        onFiltersChange={handleFiltersChange}
        onExportCSV={handleExportCSV}
        totalRows={allData.length}
        filteredRows={filteredData.length}
      />

      <div className="main-content">
        <div className="table-container">
          <VirtualTable
            data={filteredData}
            columns={currentColumns}
            onColumnResize={handleColumnResize}
            onColumnOrderChange={handleColumnOrderChange}
          />
        </div>

        <ColumnConfigPanel
          columns={currentColumns}
          views={appState.views}
          currentViewId={appState.currentViewId}
          onColumnVisibilityChange={handleColumnVisibilityChange}
          onColumnFixedChange={handleColumnFixedChange}
          onColumnOrderChange={handleColumnOrderChange}
          onViewChange={handleViewChange}
          onSaveCurrentView={handleSaveCurrentView}
          onSaveAsNewView={handleSaveAsNewView}
          onDeleteView={handleDeleteView}
        />
      </div>

      <div className="stats-bar">
        <span>当前视图: <strong>{currentView?.name || '-'}</strong></span>
        <span>可见列: <strong>{currentColumns.filter(c => c.visible).length}</strong> / {currentColumns.length}</span>
        <span>固定列: <strong>{currentColumns.filter(c => c.fixed !== null).length}</strong></span>
        <span>数据总行数: <strong>{allData.length.toLocaleString()}</strong></span>
      </div>
    </div>
  );
}
