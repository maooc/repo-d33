import React from 'react';
import { FilterState } from '../types';

interface ToolbarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onExportCSV: () => void;
  totalRows: number;
  filteredRows: number;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  filters,
  onFiltersChange,
  onExportCSV,
  totalRows,
  filteredRows,
}) => {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFiltersChange({ ...filters, searchText: e.target.value });
  };

  const handleStatusFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFiltersChange({ ...filters, statusFilter: e.target.value });
  };

  const handleIndustryFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFiltersChange({ ...filters, industryFilter: e.target.value });
  };

  const handleCustomerTypeFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFiltersChange({ ...filters, customerTypeFilter: e.target.value });
  };

  const handleClearFilters = () => {
    onFiltersChange({
      searchText: '',
      statusFilter: '',
      industryFilter: '',
      customerTypeFilter: '',
    });
  };

  return (
    <div className="toolbar">
      <input
        type="text"
        placeholder="搜索客户名称、联系人、电话、邮箱..."
        className="search-input"
        value={filters.searchText}
        onChange={handleSearchChange}
      />

      <select
        className="select-input"
        value={filters.statusFilter}
        onChange={handleStatusFilterChange}
      >
        <option value="">全部状态</option>
        <option value="活跃">活跃</option>
        <option value="休眠">休眠</option>
        <option value="流失">流失</option>
        <option value="跟进中">跟进中</option>
        <option value="已签约">已签约</option>
        <option value="已过期">已过期</option>
      </select>

      <select
        className="select-input"
        value={filters.industryFilter}
        onChange={handleIndustryFilterChange}
      >
        <option value="">全部行业</option>
        <option value="互联网">互联网</option>
        <option value="金融">金融</option>
        <option value="制造业">制造业</option>
        <option value="零售业">零售业</option>
        <option value="医疗健康">医疗健康</option>
        <option value="教育">教育</option>
        <option value="房地产">房地产</option>
        <option value="物流">物流</option>
        <option value="能源">能源</option>
        <option value="通信">通信</option>
      </select>

      <select
        className="select-input"
        value={filters.customerTypeFilter}
        onChange={handleCustomerTypeFilterChange}
      >
        <option value="">全部类型</option>
        <option value="新客户">新客户</option>
        <option value="活跃客户">活跃客户</option>
        <option value="潜在客户">潜在客户</option>
        <option value="流失客户">流失客户</option>
        <option value="VIP客户">VIP客户</option>
      </select>

      <button
        className="button button-secondary"
        onClick={handleClearFilters}
      >
        清除筛选
      </button>

      <button
        className="button button-success"
        onClick={onExportCSV}
        title="导出当前视图前 1000 行 CSV"
      >
        导出 CSV
      </button>

      <div style={{ marginLeft: 'auto', fontSize: '13px', color: '#666' }}>
        <strong>{filteredRows}</strong> / {totalRows} 条记录
        {filters.searchText || filters.statusFilter || filters.industryFilter || filters.customerTypeFilter ? (
          <span style={{ marginLeft: '8px', color: '#1976d2' }}>（已筛选）</span>
        ) : null}
      </div>
    </div>
  );
};
