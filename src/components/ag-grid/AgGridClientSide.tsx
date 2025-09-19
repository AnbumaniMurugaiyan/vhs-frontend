import { AgGridReact } from 'ag-grid-react';
import * as XLSX from 'xlsx';
import { Tooltip, Spin } from 'antd';
import { GridHeaderExt } from './grid';
import { createGridOptions, DEFAULT_PAGE_SIZE } from './grid.const';

import { PrlLoading } from '@/components';
import {
  columnOrder,
  columnRenameMapping,
  filteredRowData,
  capitalizeFirstLetter,
  shippingCompanies,
} from '@/constants/common.const';
import { toastError } from '@/helpers/notification.helper';
import {
  ColDef,
  FilterChangedEvent,
  GridOptions,
  IDetailCellRendererParams,
} from 'ag-grid-community';
import 'ag-grid-enterprise';
import cx from 'classnames';
import {
  MutableRefObject,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import './index.scss';
import { accessibleOnClick } from '@/helpers/accesibleOnClick.helper';
import { uniqueId } from 'lodash';
import { icExternalLink, icTooltip } from '@/assets/images';
import { requestWithJwt } from '@/api/request';

interface IAgGridClientSideProps<T = unknown> {
  onFirstDataRendered: () => void;
  rowSelection: 'single' | 'multiple';
  rowMultiSelectWithClick: boolean;
  columnDefs: ColDef[];
  fetchRowData: () => Promise<void>;
  rowData: any;
  moduleTemplate: string;
  gridSize: any;
  masterDetail?: boolean;
  detailCellRendererParams?: IDetailCellRendererParams<any, any>;
  gridRef: MutableRefObject<AgGridReact<T>>;
  isLoading: boolean;
  isRowSelectable?: (node: any) => boolean;
  detailGridOptions: GridOptions<any>;
  onRowClicked?: any;
  tabName?: any;
  originalScheduleList?: any;
  setSelectedScheduleList?: any;
  selectedScheduleList?: any;
  showEmail?: any;
  customPageSize?: any;
  excelName?: any;
  aggridName?: any;
  gridApi?: any;
  hideExcel?: boolean;
  showNote?: boolean;
  onRowDoubleClicked?: any;
}

const CellRenderComponent = (props) => {
  const { value } = props; // `value` is the cell value

  return (
    <Tooltip title={value}>
      {/* Wrap cell content with a tooltip */}
      <div
        style={{
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          fontSize: 7,
          fontWeight: 'bold',
        }}
      >
        {value}
      </div>
    </Tooltip>
  );
};

const LogoRenderComponent = (props) => {
  const { value } = props; // `value` is the cell value

  const newValue = shippingCompanies?.find((item) => item?.shortName === value);
  const shortName = newValue?.shortName;
  const name = newValue?.name;
  const link = newValue?.link;

  const handleClick = () => {
    if (link) {
      window.open(link, '_blank'); // Opens the link in a new tab
    }
  };

  return (
    <Tooltip title={name}>
      {/* Wrap cell content with a tooltip */}
      <div
        {...accessibleOnClick(handleClick)}
        style={{
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          fontSize: 7,
          fontWeight: 'bold',
          cursor: link ? 'pointer' : 'default', // Show pointer cursor only if a link exists
          textDecoration: link ? 'underline' : 'none', // Underline clickable text
        }}
        className={`${link ? 'text-[#3B9FF3] font-semibold' : 'text-black'} flex cursor-pointer`}
      >
        {shortName || value}{' '}
        <div>
          {link && (
            <img src={icExternalLink} className="w-3 h-2 pl-1 mt-1" alt="" />
          )}
        </div>
      </div>
    </Tooltip>
  );
};

const VesselHighlightComponent = (props) => {
  const { value } = props;
  return (
    <Tooltip title="Click to view Schedule Details">
      {value && (
        <div className="cursor-pointer text-[#3B9FF3] font-semibold flex ">
          <img src={icTooltip} className="w-3 h-3 pr-1" alt="tooltip" /> {value}
        </div>
      )}
    </Tooltip>
  );
};

const VesselRenderComponent = (props) => {
  const { value } = props;
  const vessel_code = props?.data?.Vessel_Code || props?.data?.vessel_code;

  const [vesselInfo, setVesselInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tooltipOpen, setTooltipOpen] = useState(false);

  const fetchVesselDetails = async () => {
    if (!value || loading || vesselInfo) return; // Prevent unnecessary API calls

    setLoading(true);
    try {
      const response: any = await requestWithJwt.get(
        `/auth/get-vessel-details/?vessel_code=${vessel_code}`,
      );
      // Remove the unwanted keys (IMO, MMSI, Vessel_Code)
      const { MMSI, Vessel_Code, ...filteredData } = response;
      setVesselInfo(filteredData);
    } catch (error) {
      console.error('Error fetching vessel details:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderTooltipContent = () => {
    if (loading)
      return (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '8px',
          }}
        >
          <Spin size="small" />{' '}
          <span style={{ marginLeft: '8px', color: 'black' }}>Loading...</span>
        </div>
      );

    return vesselInfo?.IMO ? (
      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <caption className="font-bold border bg-[#3B9FF3] text-white rounded-t-sm">
          Vessel Details
        </caption>
        <tbody>
          {Object.entries(vesselInfo).map(
            ([key, value]: [string, string], index) => (
              <tr
                key={uniqueId()}
                style={{
                  backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white',
                }}
              >
                <td
                  style={{
                    fontWeight: 'bold',
                    padding: '4px',
                    border: '1px solid #ddd',
                    color: 'black',
                  }}
                >
                  {key.replace(/_/g, ' ')}
                </td>
                <td
                  style={{
                    padding: '4px',
                    border: '1px solid #ddd',
                    color: 'black',
                  }}
                >
                  {value || 'N/A'}
                </td>
              </tr>
            ),
          )}
        </tbody>
      </table>
    ) : (
      <div className="text-black">No data</div>
    );
  };

  return (
    <Tooltip
      title={renderTooltipContent()}
      open={tooltipOpen}
      onOpenChange={(open) => {
        setTooltipOpen(open);
        if (open) fetchVesselDetails();
      }}
      color="white"
      placement="right"
      styles={{
        body: {
          maxWidth: 400,
        },
      }}
    >
      {value && (
        <div className="cursor-pointer text-[#3B9FF3] font-semibold flex ">
          <img src={icTooltip} className="w-3 h-3 pr-1" alt="tooltip" /> {value}
        </div>
      )}
    </Tooltip>
  );
};

const AgGridClientSide = <T = unknown,>({
  onFirstDataRendered,
  rowSelection = 'single',
  rowMultiSelectWithClick = false,
  masterDetail = false,
  detailCellRendererParams,
  columnDefs,
  fetchRowData,
  rowData,
  moduleTemplate,
  gridSize = 'h-64',
  gridRef,
  gridApi,
  isLoading = false,
  onRowClicked,
  detailGridOptions,
  tabName,
  originalScheduleList,
  setSelectedScheduleList,
  showEmail,
  customPageSize,
  excelName,
  aggridName,
  hideExcel,
  showNote,
  onRowDoubleClicked,
}: Partial<IAgGridClientSideProps<T>>) => {
  const [isMultiColumnFilter, setIsMultiColumnFilter] =
    useState<boolean>(false);
  const [currentFilterModel, setCurrentFilterModel] = useState<{
    [key: string]: any;
  }>();
  const gridOptions = useMemo<GridOptions>(() => createGridOptions(), []);
  const pageSize = customPageSize || DEFAULT_PAGE_SIZE; // Default value is 100
  const onFilterChanged = useCallback((event: FilterChangedEvent) => {
    const filterModel = event.api.getFilterModel();
    setCurrentFilterModel(filterModel);
  }, []);
  const filterAgGrid = useMemo(() => {
    return isMultiColumnFilter ? 'agMultiColumnFilter' : 'agTextColumnFilter';
  }, [isMultiColumnFilter]);
  const [newColumnDefs, setNewColumnDefs] = useState<ColDef[]>([]);

  useEffect(() => {
    if (columnDefs) {
      const columnDefsMapping = columnDefs.map((colDelf) => {
        if (colDelf.field === 'action' || colDelf.field === '') {
          return colDelf;
        }
        const newColDef: ColDef = {
          ...colDelf,
          filter: filterAgGrid,
        };
        return newColDef;
      });
      setNewColumnDefs(columnDefsMapping);
    }
  }, [columnDefs, filterAgGrid]);

  const onGridSizeChanged = useCallback(() => {
    gridRef?.current?.api.sizeColumnsToFit();
  }, [gridRef]);
  const onGridReady = useCallback(async () => {
    if (typeof fetchRowData === 'function') {
      gridRef?.current?.api.showLoadingOverlay();
      try {
        await fetchRowData();
      } catch (err) {
        toastError(err.message);
      } finally {
        gridRef?.current?.api.hideOverlay();
      }
      return;
    }
    gridRef?.current?.api.sizeColumnsToFit();
  }, [fetchRowData, gridRef]);

  const onCellKeyDown = useCallback(
    (params) => {
      const { api: gridApi }: any = gridRef.current;
      const editCells = gridApi?.getEditingCells();
      const currentCell = gridApi?.getFocusedCell();

      if (editCells?.length < 1) return;

      const currentCellIndex = editCells?.findIndex(
        (item) => item?.column?.getColId() === currentCell?.column?.getColId(),
      );
      const nextCellIndex = currentCellIndex + 1;
      const preCellIndex = currentCellIndex - 1;

      const ARROW_RIGHT = 'ArrowRight';
      const ARROW_LEFT = 'ArrowLeft';
      const key = params?.event?.key;

      switch (key) {
        case ARROW_RIGHT:
          // Work around when at the last index edit cell
          if (currentCell?.column?.getColId() === 'modelName') return;

          gridApi.setTabToNextCell(() => ({
            rowIndex: currentCell?.rowIndex,
            column: editCells[nextCellIndex]?.column,
            rowPinned: currentCell?.rowPinned,
          }));
          gridApi?.tabToNextCell();
          gridApi?.ensureColumnVisible(
            editCells[nextCellIndex]?.column?.getColId(),
            'middle',
          );

          break;
        case ARROW_LEFT:
          gridApi?.setTabToNextCell(() => ({
            rowIndex: currentCell?.rowIndex,
            column: editCells[preCellIndex]?.column,
            rowPinned: currentCell?.rowPinned,
          }));
          gridApi?.tabToNextCell();
          gridApi.ensureColumnVisible(
            editCells[preCellIndex]?.column?.getColId(),
            'middle',
          );
          break;
      }
    },
    [gridRef],
  );

  const [wrapText, setWrapText] = useState<boolean>(false);
  const handleWordWrap = useCallback(() => {
    setWrapText(!wrapText);
  }, [wrapText]);

  const handleExportCsvOrExcel = useCallback(
    (fileType: string) => {
      if (gridRef.current) {
        const fileName = rowData?.[0]?.From_Port
          ? `${capitalizeFirstLetter(
              rowData[0].From_Port,
            )}-${capitalizeFirstLetter(rowData[0].To_Port)}`
          : 'Schedule-Details';
        if (fileType === 'csv') {
          // Convert JSON to CSV format
          const headers =
            columnOrder
              .map((key) => columnRenameMapping[key] || key) // Use renamed column names for headers
              .join(',') + '\n';

          const rows = filteredRowData({ rowData })
            .map((row) =>
              Object.values(row)
                .map((value) =>
                  typeof value === 'object' ? JSON.stringify(value) : value,
                )
                .join(','),
            )
            .join('\n');

          const csvContent = headers + rows;

          // Create a Blob for the CSV file
          const blob = new Blob([csvContent], { type: 'text/csv' });
          const url = URL.createObjectURL(blob);

          // Create a temporary anchor tag to trigger download
          const a = document.createElement('a');
          a.href = url;
          a.download = `${fileName}.csv`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        } else if (fileType === 'xlsx') {
          // Rename headers for Excel
          const renamedHeaders = columnOrder.map(
            (key) => columnRenameMapping[key] || key,
          );

          // Create Excel worksheet with renamed headers
          const worksheet = XLSX.utils.json_to_sheet(
            filteredRowData({ rowData }),
            {
              header: renamedHeaders,
            },
          );
          const workbook = XLSX.utils.book_new();
          XLSX.utils.book_append_sheet(workbook, worksheet, fileName);
          XLSX.writeFile(workbook, `SSS-${fileName}.xlsx`);
        }
      }
    },
    [gridRef, rowData],
  );

  const isMobile = window.innerWidth < 768;

  return (
    <PrlLoading isLoading={isLoading}>
      <div id={`agGridTableTheme${moduleTemplate}`} className={'relative'}>
        <div
          id={`tableGrid${moduleTemplate}`}
          className={cx('ag-theme-alpine ', gridSize)}
        >
          <GridHeaderExt
            gridSizeClass={gridSize}
            totalRecords={rowData?.length}
            rowData={rowData}
            tabName={tabName}
            grid={gridRef?.current}
            gridApi={gridApi?.current}
            setIsMultiColumnFilter={setIsMultiColumnFilter}
            currentFilterModel={currentFilterModel}
            moduleTemplate={moduleTemplate}
            handleWordWrap={handleWordWrap}
            handleExportCsvOrExcel={handleExportCsvOrExcel}
            originalScheduleList={originalScheduleList}
            setSelectedScheduleList={setSelectedScheduleList}
            showEmail={showEmail}
            aggridName={aggridName}
            excelName={excelName}
            hideExcel={hideExcel}
            showNote={showNote}
          />
          <AgGridReact
            rowHeight={isMobile ? 10 : 15}
            gridOptions={{ ...gridOptions, ...detailGridOptions }}
            rowSelection={rowSelection}
            rowMultiSelectWithClick={rowMultiSelectWithClick}
            ref={gridApi}
            rowData={rowData}
            loading={isLoading}
            overlayNoRowsTemplate={`<span aria-live="polite" aria-atomic="true";pos>${
              isLoading ? '' : 'No data found!'
            }</span>`}
            overlayLoadingTemplate="<span></span>"
            columnDefs={newColumnDefs}
            masterDetail={masterDetail}
            detailCellRendererParams={detailCellRendererParams}
            onGridSizeChanged={onGridSizeChanged}
            onGridReady={onGridReady}
            onFilterChanged={onFilterChanged}
            paginationPageSize={pageSize}
            onFirstDataRendered={onFirstDataRendered}
            onCellKeyDown={onCellKeyDown}
            onRowDoubleClicked={onRowDoubleClicked}
            components={{
              cellRenderer: CellRenderComponent, // Register your custom cell renderer
              logoRenderer: LogoRenderComponent, // Register your custom cell renderer
              vesselRenderer: VesselRenderComponent, // Register your custom cell renderer
              vesselHighlighter: VesselHighlightComponent, // Register your custom cell renderer
            }}
            onCellClicked={onRowClicked}
            defaultColDef={{
              resizable: true,
              wrapText: wrapText,
              autoHeight: true,
              wrapHeaderText: true,
              autoHeaderHeight: true,
              enablePivot: true,
              enableRowGroup: true,
              filter: true,
              floatingFilter: true,
              enableValue: true,
            }}
          />
        </div>
      </div>
    </PrlLoading>
  );
};
export default AgGridClientSide;
