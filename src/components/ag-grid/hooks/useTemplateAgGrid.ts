import CsvAgGrid from '@/assets/images/icon/ag-grid/csv.svg';
import ExcelAgGrid from '@/assets/images/icon/ag-grid/excel.svg';
import ResetAgGrid from '@/assets/images/icon/ag-grid/reset.svg';
import { columnRenameMapping } from '@/constants/common.const';
import { ItemTemplate } from '@/types/grid';
import { AgGridReact } from 'ag-grid-react';
import { useMemo } from 'react';
import { TEXT_ACTION_TEMPLATE } from '../grid.const';

interface Props {
  moduleTemplate?: string;
  setTitleModal?: React.Dispatch<React.SetStateAction<string>>;
  setOpenModal?: React.Dispatch<React.SetStateAction<boolean>>;
  setOpenModalDelete?: React.Dispatch<React.SetStateAction<boolean>>;
  element?: HTMLElement;
  grid?: AgGridReact<unknown>;
  setIsMultiColumnFilter?: React.Dispatch<React.SetStateAction<boolean>>;
  templateSelected: ItemTemplate;
  currentFilterModel: unknown;
  handleExportCsvOrExcel?: (fileType: string) => void;
  handleWordWrap?: () => void;
  rowData?: any;
  excelName?: any;
  gridApi?: any;
  hideExcel?: boolean;
}

const useTemplateAgGrid = (props: Props) => {
  const { grid, excelName, gridApi, hideExcel } = props;

  const templateAgGrid = useMemo(() => {
    const processHeaderCallback = (params) =>
      columnRenameMapping[params.column.getColId()] ||
      params.column.getColDef().headerName;

    if (hideExcel) {
      return [
        {
          label: TEXT_ACTION_TEMPLATE.reset,
          icon: ResetAgGrid,
          onClick: () => {
            grid?.columnApi?.resetColumnState();
            grid?.api?.setFilterModel(null);
          },
        },
      ];
    }

    return [
      {
        label: TEXT_ACTION_TEMPLATE.reset,
        icon: ResetAgGrid,
        onClick: () => {
          grid?.columnApi?.resetColumnState();
          grid?.api?.setFilterModel(null);
        },
      },
      {
        label: TEXT_ACTION_TEMPLATE.excel,
        icon: ExcelAgGrid,
        onClick: () => {
          console.log('excel-grid?.api', grid?.api);
          console.log('gridApi', gridApi?.api);
          grid?.api.exportDataAsExcel({
            fileName: `SSS-${excelName}.xlsx`,
            processHeaderCallback,
          });
        },
      },
      {
        label: TEXT_ACTION_TEMPLATE.CSV,
        icon: CsvAgGrid,
        onClick: () => {
          grid?.api.exportDataAsCsv({
            fileName: `SSS-${excelName}.csv`,
            processHeaderCallback,
          });
        },
      },
    ];
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [grid?.columnApi, grid?.api, gridApi, excelName]);

  const templateOptions = useMemo(() => templateAgGrid, [templateAgGrid]);
  return { templateOptions };
};

export default useTemplateAgGrid;
