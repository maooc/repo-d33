export type ColumnFixedPosition = 'left' | 'right' | null;

export interface ColumnConfig {
  field: string;
  title: string;
  width: number;
  visible: boolean;
  fixed: ColumnFixedPosition;
  order: number;
  minWidth?: number;
}

export interface ViewConfig {
  id: string;
  name: string;
  columns: ColumnConfig[];
}

export interface CustomerData {
  id: string;
  customerName: string;
  contactName: string;
  contactTitle: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  companySize: string;
  industry: string;
  revenue: number;
  employeeCount: number;
  customerType: string;
  status: string;
  lastContactDate: string;
  nextFollowUpDate: string;
  accountManager: string;
  creditRating: string;
  paymentTerms: string;
  totalPurchases: number;
  lastPurchaseDate: string;
  notes: string;
}

export interface FilterState {
  searchText: string;
  statusFilter: string;
  industryFilter: string;
  customerTypeFilter: string;
}

export interface AppState {
  currentViewId: string;
  views: ViewConfig[];
  filters: FilterState;
}
