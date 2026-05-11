import { ColumnConfig, CustomerData } from '../types';
import { escapeCsvValue } from './formatters';

export function exportToCSV(
  data: CustomerData[],
  columns: ColumnConfig[],
  maxRows: number = 1000
): void {
  const visibleColumns = columns
    .filter(col => col.visible)
    .sort((a, b) => a.order - b.order);

  if (visibleColumns.length === 0) {
    alert('当前视图没有可见列，无法导出');
    return;
  }

  const exportData = data.slice(0, maxRows);

  const headerRow = visibleColumns
    .map(col => escapeCsvValue(col.title))
    .join(',');

  const dataRows = exportData.map(row => {
    return visibleColumns
      .map(col => {
        const value = row[col.field as keyof CustomerData];
        if (value === null || value === undefined) {
          return '';
        }
        return escapeCsvValue(String(value));
      })
      .join(',');
  });

  const csvContent = [headerRow, ...dataRows].join('\n');

  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });

  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  const timestamp = new Date().toISOString().slice(0, 10);
  const filename = `客户数据_${timestamp}_前${exportData.length}行.csv`;

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
