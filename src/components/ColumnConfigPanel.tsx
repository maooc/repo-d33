import React, { useState, useCallback } from 'react';
import { ColumnConfig, ColumnFixedPosition, ViewConfig } from '../types';

interface ColumnConfigPanelProps {
  columns: ColumnConfig[];
  views: ViewConfig[];
  currentViewId: string;
  onColumnVisibilityChange: (field: string, visible: boolean) => void;
  onColumnFixedChange: (field: string, fixed: ColumnFixedPosition) => void;
  onColumnOrderChange: (sourceField: string, targetField: string) => void;
  onViewChange: (viewId: string) => void;
  onSaveCurrentView: () => void;
  onSaveAsNewView: (name: string) => void;
  onDeleteView: (viewId: string) => void;
}

export const ColumnConfigPanel: React.FC<ColumnConfigPanelProps> = ({
  columns,
  views,
  currentViewId,
  onColumnVisibilityChange,
  onColumnFixedChange,
  onColumnOrderChange,
  onViewChange,
  onSaveCurrentView,
  onSaveAsNewView,
  onDeleteView,
}) => {
  const [dragColumn, setDragColumn] = useState<string | null>(null);
  const [dropColumn, setDropColumn] = useState<string | null>(null);
  const [showSaveAsInput, setShowSaveAsInput] = useState(false);
  const [newViewName, setNewViewName] = useState('');

  const sortedColumns = [...columns].sort((a, b) => a.order - b.order);

  const handleDragStart = useCallback((e: React.DragEvent, field: string) => {
    setDragColumn(field);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', field);
  }, []);

  const handleDragEnd = useCallback(() => {
    setDragColumn(null);
    setDropColumn(null);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent, field: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDropColumn(field);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDropColumn(null);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, targetField: string) => {
    e.preventDefault();
    const sourceField = e.dataTransfer.getData('text/plain');
    if (sourceField && sourceField !== targetField) {
      onColumnOrderChange(sourceField, targetField);
    }
    setDragColumn(null);
    setDropColumn(null);
  }, [onColumnOrderChange]);

  const handleSaveAsClick = () => {
    if (newViewName.trim()) {
      onSaveAsNewView(newViewName.trim());
      setNewViewName('');
      setShowSaveAsInput(false);
    }
  };

  const handleDeleteClick = (viewId: string) => {
    if (window.confirm(`确定要删除视图 \"${views.find(v => v.id === viewId)?.name}\" 吗？`)) {
      onDeleteView(viewId);
    }
  };

  const getFixedButtonClass = (currentFixed: ColumnFixedPosition, targetFixed: ColumnFixedPosition) => {
    return currentFixed === targetFixed ? 'fixed-button active' : 'fixed-button';
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>列配置</h2>
        <span style={{ fontSize: '12px', color: '#999' }}>
          共 {columns.length} 列
        </span>
      </div>

      <div className="sidebar-content">
        <div className="view-selector">
          <label>当前视图</label>
          <select
            value={currentViewId}
            onChange={(e) => onViewChange(e.target.value)}
            className="select-input"
          >
            {views.map(view => (
              <option key={view.id} value={view.id}>
                {view.name}
              </option>
            ))}
          </select>

          <div className="view-actions">
            <button
              className="button button-secondary"
              onClick={onSaveCurrentView}
              title="保存当前视图的列配置"
            >
              保存视图
            </button>
            <button
              className="button button-primary"
              onClick={() => setShowSaveAsInput(!showSaveAsInput)}
            >
              另存为
            </button>
            {currentViewId !== 'default' && (
              <button
                className="button button-secondary"
                onClick={() => handleDeleteClick(currentViewId)}
                title="删除当前视图"
              >
                删除
              </button>
            )}
          </div>

          {showSaveAsInput && (
            <div className="view-name-input">
              <input
                type="text"
                placeholder="请输入视图名称"
                value={newViewName}
                onChange={(e) => setNewViewName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSaveAsClick();
                  if (e.key === 'Escape') {
                    setShowSaveAsInput(false);
                    setNewViewName('');
                  }
                }}
              />
              <div className="view-actions">
                <button
                  className="button button-primary"
                  onClick={handleSaveAsClick}
                  disabled={!newViewName.trim()}
                >
                  确定
                </button>
                <button
                  className="button button-secondary"
                  onClick={() => {
                    setShowSaveAsInput(false);
                    setNewViewName('');
                  }}
                >
                  取消
                </button>
              </div>
            </div>
          )}
        </div>

        <div style={{ marginBottom: '12px' }}>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#333', marginBottom: '8px' }}>
            列列表（拖拽调整顺序）
          </label>
        </div>

        <div className="column-config-list">
          {sortedColumns.map((column) => {
            const isDragging = dragColumn === column.field;
            const isDropTarget = dropColumn === column.field && dragColumn !== column.field;

            return (
              <div
                key={column.field}
                className={`column-config-item ${isDragging ? 'dragging' : ''} ${isDropTarget ? 'drag-over' : ''}`}
                draggable
                onDragStart={(e) => handleDragStart(e, column.field)}
                onDragEnd={handleDragEnd}
                onDragOver={(e) => handleDragOver(e, column.field)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, column.field)}
              >
                <span className="drag-handle">⋮⋮</span>
                <input
                  type="checkbox"
                  className="column-checkbox"
                  checked={column.visible}
                  onChange={(e) => onColumnVisibilityChange(column.field, e.target.checked)}
                />
                <span className={`column-title ${!column.visible ? 'hidden' : ''}`}>
                  {column.title}
                </span>
                <div className="fixed-buttons">
                  <button
                    className={getFixedButtonClass(column.fixed, 'left')}
                    onClick={() => onColumnFixedChange(column.field, column.fixed === 'left' ? null : 'left')}
                    title="固定到左侧"
                  >
                    左
                  </button>
                  <button
                    className={getFixedButtonClass(column.fixed, null)}
                    onClick={() => onColumnFixedChange(column.field, null)}
                    title="不固定"
                  >
                    无
                  </button>
                  <button
                    className={getFixedButtonClass(column.fixed, 'right')}
                    onClick={() => onColumnFixedChange(column.field, column.fixed === 'right' ? null : 'right')}
                    title="固定到右侧"
                  >
                    右
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
