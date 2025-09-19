import { ColDef, GridOptions, ITooltipParams } from 'ag-grid-community';
import _ from 'lodash';
const getNestedValue = <T = unknown>(data: T, path: string): unknown => {
  if (!path) return undefined;
  return _.get(data, path);
};

export const ROW_HEIGHT = 27;
export const defaultColDef: ColDef = {
  resizable: true,
  sortable: true,
  filter: 'agTextColumnFilter',
  flex: 1, // Use flex to allow dynamic resizing
  enableRowGroup: true,
  floatingFilter: true,
  tooltipValueGetter: (params: ITooltipParams) => {
    return params.valueFormatted ?? params.value;
  },
  valueGetter: function (params) {
    const nestedValue = getNestedValue(params.data, params.colDef.field);
    return nestedValue ?? '';
  },
};
export const gridOptions: GridOptions = {
  defaultColDef: defaultColDef,
  enableBrowserTooltips: true,
  rowHeight: ROW_HEIGHT,
  headerHeight: ROW_HEIGHT,
  floatingFiltersHeight: ROW_HEIGHT,
  pagination: true,
  rowSelection: 'single',
  animateRows: true,
  sideBar: { toolPanels: ['columns'] },
  rowGroupPanelShow: 'always',
  autoGroupColumnDef: {
    minWidth: 300,
  },
};
const isMobile = window.innerWidth < 768;
export function createGridOptions(): GridOptions {
  // Grid Options are properties passed to the grid
  return {
    defaultColDef: defaultColDef,
    enableBrowserTooltips: true,
    rowHeight: isMobile ? 30 : ROW_HEIGHT,
    headerHeight: isMobile ? 30 : ROW_HEIGHT,
    floatingFiltersHeight: isMobile ? 30 : ROW_HEIGHT,
    pagination: !isMobile,
    rowSelection: 'single',
    animateRows: true,
    sideBar: isMobile ? null : { toolPanels: ['columns'] },
    rowGroupPanelShow: 'always',
    autoGroupColumnDef: {
      minWidth: isMobile ? 150 : 300, // Adjust for mobile
      filter: false,
      enableRowGroup: false,
      sortable: false,
      lockPosition: true,
    },
    suppressMenuHide: isMobile,
    columnMenu: 'legacy',
  };
}

export const DEFAULT_PAGE_SIZE = 20;

export const gridSizeClass = {
  small: 'h-64',
  medium: 'h-96',
  large: 'grid-height-auto',
};

export const TEXT_ACTION_TEMPLATE = {
  // saveTemplate: 'Save template',
  // saveAsTemplate: 'Save as template',
  // deleteTemplate: 'Delete template',
  // globalTemplate: 'Global template',
  // distinctFilter: 'Distinct filter',
  // conditionFilter: 'Condition filter',
  // multipleFilter: 'Multiple filter',
  reset: 'Reset',
  excel: 'Excel',
  CSV: 'CSV',
  fullScreen: 'Full screen',
  'Send Mail': 'Send Mail',
  // wordWrap: 'Word wrap',
};
