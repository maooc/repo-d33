import { AppState } from '../types';
import { DEFAULT_VIEWS, STORAGE_KEYS } from '../config/columnConfig';

const DEFAULT_FILTERS = {
  searchText: '',
  statusFilter: '',
  industryFilter: '',
  customerTypeFilter: '',
};

const DEFAULT_STATE: AppState = {
  currentViewId: 'default',
  views: DEFAULT_VIEWS,
  filters: DEFAULT_FILTERS,
};

export function saveAppState(state: AppState): void {
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEYS.APP_STATE, serialized);
  } catch (error) {
    console.error('保存到 localStorage 失败:', error);
  }
}

export function loadAppState(): AppState {
  try {
    const serialized = localStorage.getItem(STORAGE_KEYS.APP_STATE);
    if (serialized) {
      const parsed = JSON.parse(serialized) as AppState;
      return {
        ...DEFAULT_STATE,
        ...parsed,
        views: parsed.views.length > 0 ? parsed.views : DEFAULT_VIEWS,
        filters: parsed.filters || DEFAULT_FILTERS,
      };
    }
  } catch (error) {
    console.error('从 localStorage 加载失败:', error);
  }
  return DEFAULT_STATE;
}

export function clearAppState(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.APP_STATE);
  } catch (error) {
    console.error('清除 localStorage 失败:', error);
  }
}
