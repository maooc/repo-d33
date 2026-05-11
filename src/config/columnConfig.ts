import { ColumnConfig, ViewConfig } from '../types';

export const DEFAULT_COLUMNS: ColumnConfig[] = [
  { field: 'id', title: '客户ID', width: 120, visible: true, fixed: 'left', order: 0, minWidth: 100 },
  { field: 'customerName', title: '客户名称', width: 200, visible: true, fixed: 'left', order: 1, minWidth: 150 },
  { field: 'contactName', title: '联系人', width: 120, visible: true, fixed: null, order: 2, minWidth: 100 },
  { field: 'contactTitle', title: '职位', width: 120, visible: false, fixed: null, order: 3, minWidth: 100 },
  { field: 'phone', title: '电话', width: 140, visible: true, fixed: null, order: 4, minWidth: 120 },
  { field: 'email', title: '邮箱', width: 180, visible: true, fixed: null, order: 5, minWidth: 150 },
  { field: 'address', title: '地址', width: 200, visible: false, fixed: null, order: 6, minWidth: 150 },
  { field: 'city', title: '城市', width: 100, visible: true, fixed: null, order: 7, minWidth: 80 },
  { field: 'region', title: '地区', width: 100, visible: false, fixed: null, order: 8, minWidth: 80 },
  { field: 'postalCode', title: '邮编', width: 100, visible: false, fixed: null, order: 9, minWidth: 80 },
  { field: 'country', title: '国家', width: 100, visible: false, fixed: null, order: 10, minWidth: 80 },
  { field: 'companySize', title: '公司规模', width: 100, visible: true, fixed: null, order: 11, minWidth: 80 },
  { field: 'industry', title: '行业', width: 120, visible: true, fixed: null, order: 12, minWidth: 100 },
  { field: 'revenue', title: '年收入', width: 140, visible: true, fixed: null, order: 13, minWidth: 120 },
  { field: 'employeeCount', title: '员工数', width: 100, visible: false, fixed: null, order: 14, minWidth: 80 },
  { field: 'customerType', title: '客户类型', width: 100, visible: true, fixed: null, order: 15, minWidth: 80 },
  { field: 'status', title: '状态', width: 100, visible: true, fixed: null, order: 16, minWidth: 80 },
  { field: 'lastContactDate', title: '最近联系日期', width: 140, visible: true, fixed: null, order: 17, minWidth: 120 },
  { field: 'nextFollowUpDate', title: '下次跟进日期', width: 140, visible: false, fixed: null, order: 18, minWidth: 120 },
  { field: 'accountManager', title: '客户经理', width: 120, visible: true, fixed: null, order: 19, minWidth: 100 },
  { field: 'creditRating', title: '信用评级', width: 100, visible: false, fixed: null, order: 20, minWidth: 80 },
  { field: 'paymentTerms', title: '付款条款', width: 120, visible: false, fixed: null, order: 21, minWidth: 100 },
  { field: 'totalPurchases', title: '总采购金额', width: 140, visible: true, fixed: null, order: 22, minWidth: 120 },
  { field: 'lastPurchaseDate', title: '最近采购日期', width: 140, visible: false, fixed: null, order: 23, minWidth: 120 },
  { field: 'notes', title: '备注', width: 200, visible: false, fixed: null, order: 24, minWidth: 150 },
];

export const DEFAULT_VIEWS: ViewConfig[] = [
  {
    id: 'default',
    name: '默认视图',
    columns: DEFAULT_COLUMNS.map(col => ({ ...col })),
  },
  {
    id: 'sales',
    name: '销售视图',
    columns: DEFAULT_COLUMNS.map(col => {
      if (['id', 'customerName', 'contactName', 'phone', 'email', 'city', 'industry', 'status', 'lastContactDate', 'accountManager', 'totalPurchases'].includes(col.field)) {
        return { ...col, visible: true };
      }
      return { ...col, visible: false };
    }),
  },
  {
    id: 'finance',
    name: '财务视图',
    columns: DEFAULT_COLUMNS.map(col => {
      if (['id', 'customerName', 'industry', 'revenue', 'status', 'creditRating', 'paymentTerms', 'totalPurchases', 'lastPurchaseDate'].includes(col.field)) {
        return { ...col, visible: true };
      }
      return { ...col, visible: false };
    }),
  },
];

export const STORAGE_KEYS = {
  APP_STATE: 'customer-table-app-state',
};
