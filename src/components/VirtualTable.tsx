import React, { useRef, useState, useCallback } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { ColumnConfig, CustomerData } from '../types';
import { formatNumber, formatCurrency } from '../utils/formatters';

interface VirtualTableProps {
  data: CustomerData[];
  columns: ColumnConfig[];
  onColumnResize: (field: string, width: number) => void;
  onColumnOrderChange: (sourceField: string, targetField: string) => void;
}

export const VirtualTable: React.FC<VirtualTableProps> = ({
  data,
  columns,
  onColumnResize,
  onColumnOrderChange,
}) => {
  const parentRef = useRef<HTMLDivElement>(null);
  const [resizing, setResizing] = useState<string | null>(null);
  const [dragColumn, setDragColumn] = useState<string | null>(null);
  const [dropColumn, setDropColumn] = useState<string | null>(null);

  const visibleColumns = columns
    .filter(col => col.visible)
    .sort((a, b) => a.order - b.order);

  const fixedLeftColumns = visibleColumns.filter(col => col.fixed === 'left');
  const fixedRightColumns = visibleColumns.filter(col => col.fixed === 'right');
  const normalColumns = visibleColumns.filter(col => col.fixed === null);

  const sortedColumns = [...fixedLeftColumns, ...normalColumns, ...fixedRightColumns];

  const rowVirtualizer = useVirtualizer({
    count: data.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 48,
    overscan: 10,
  });

  const handleResizeStart = useCallback((e: React.MouseEvent, field: string) => {
    e.preventDefault();
    e.stopPropagation();
    setResizing(field);

    const startX = e.clientX;
    const column = columns.find(c => c.field === field);
    const startWidth = column?.width || 150;
    const minWidth = column?.minWidth || 100;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const newWidth = Math.max(minWidth, startWidth + deltaX);
      onColumnResize(field, newWidth);
    };

    const handleMouseUp = () => {
      setResizing(null);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }, [columns, onColumnResize]);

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

  const getCellValue = (row: CustomerData, field: string): React.ReactNode => {
    const value = row[field as keyof CustomerData];
    
    if (value === null || value === undefined) {
      return '-';
    }

    if (field === 'revenue' || field === 'totalPurchases') {
      return formatCurrency(value as number);
    }

    if (field === 'employeeCount') {
      return formatNumber(value as number);
    }

    return String(value);
  };

  const getFixedPosition = (column: ColumnConfig): string => {
    if (column.fixed === 'left') {
      const columnIndex = fixedLeftColumns.findIndex(col => col.field === column.field);
      const leftColumns = fixedLeftColumns.filter((_c, idx) => idx < columnIndex);
      const leftOffset = leftColumns.reduce((sum, c) => sum + c.width, 0);
      return `${leftOffset}px`;
    }
    if (column.fixed === 'right') {
      const columnIndex = fixedRightColumns.findIndex(col => col.field === column.field);
      const rightColumns = fixedRightColumns.filter((_c, idx) => idx > columnIndex);
      const rightOffset = rightColumns.reduce((sum, c) => sum + c.width, 0);
      return `${rightOffset}px`;
    }
    return '';
  };

  if (data.length === 0) {
    return (
      <div className="empty-state">
        <svg width="64" height="64" fill="none" stroke="#999" strokeWidth="1">
          <circle cx="32" cy="32" r="28" />
          <path d="M20 32l8 8 16-16" />
        </svg>
        <p>暂无数据</p>
      </div>
    );
  }

  return (
    <div ref={parentRef} className="virtual-table-wrapper">
      <table className="virtual-table" style={{ width: sortedColumns.reduce((sum, c) => sum + c.width, 0) }}>
        <thead>
          <tr>
            {sortedColumns.map((column) => {
              const isDragging = dragColumn === column.field;
              const isDropTarget = dropColumn === column.field && dragColumn !== column.field;
              const fixedPos = getFixedPosition(column);
              const hasFixedClass = column.fixed !== null;

              return (
                <th
                  key={column.field}
                  style={{
                    width: column.width,
                    minWidth: column.minWidth || 100,
                    left: column.fixed === 'left' ? fixedPos : undefined,
                    right: column.fixed === 'right' ? fixedPos : undefined,
                    opacity: isDragging ? 0.5 : 1,
                    backgroundColor: isDropTarget ? '#e3f2fd' : undefined,
                  }}
                  className={`${hasFixedClass ? `fixed-${column.fixed}` : ''}`}
                  draggable
                  onDragStart={(e) => handleDragStart(e, column.field)}
                  onDragEnd={handleDragEnd}
                  onDragOver={(e) => handleDragOver(e, column.field)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, column.field)}
                >
                  <div className="column-header">
                    <div className="column-header-content">
                      {column.title}
                      {column.fixed && (
                        <span className="fixed-indicator">
                          {column.fixed === 'left' ? '← 固定' : '固定 →'}
                        </span>
                      )}
                    </div>
                    <div
                      className="resize-handle"
                      onMouseDown={(e) => handleResizeStart(e, column.field)}
                      style={{ cursor: resizing === column.field ? 'col-resize' : 'col-resize' }}
                    />
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody style={{ height: rowVirtualizer.getTotalSize() }}>
          {rowVirtualizer.getVirtualItems().map((virtualRow) => {
            const row = data[virtualRow.index];
            return (
              <tr
                key={virtualRow.index}
                style={{
                  height: virtualRow.size,
                  transform: `translateY(${virtualRow.start}px)`,
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                }}
              >
                {sortedColumns.map((column) => {
                  const fixedPos = getFixedPosition(column);
                  const hasFixedClass = column.fixed !== null;

                  return (
                    <td
                      key={column.field}
                      style={{
                        width: column.width,
                        minWidth: column.minWidth || 100,
                        left: column.fixed === 'left' ? fixedPos : undefined,
                        right: column.fixed === 'right' ? fixedPos : undefined,
                      }}
                      className={`${hasFixedClass ? `fixed-${column.fixed}` : ''}`}
                    >
                      {getCellValue(row, column.field)}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
