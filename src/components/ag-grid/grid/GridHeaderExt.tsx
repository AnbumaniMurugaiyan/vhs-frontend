import { icCloseCircle, icMail, icTooltip } from '@/assets/images';
import FullscreenAgGrid from '@/assets/images/icon/ag-grid/fullScreen.svg';
import { uniqueId } from '@/constants/common.const';
import { accessibleOnClick } from '@/helpers/accesibleOnClick.helper';
import { toastSuccess } from '@/helpers/notification.helper';
import { useAppDispatch, useAppSelector } from '@/store';
import {
  deleteTemplateAction,
  fetchDetailTemplateAction,
} from '@/store/aggrid-template/aggridTemplateAction';
import { ItemTemplate, TemplateDetail, TemplateType } from '@/types/grid';
import { ArrowRightOutlined } from '@ant-design/icons';
import { AgGridReact } from 'ag-grid-react';
import { Space, Tooltip } from 'antd';
import cx from 'classnames';
import React, {
  lazy,
  memo,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import useTemplateAgGrid from '../hooks/useTemplateAgGrid';
import SendMailModal from './SendMailModal';

interface GridHeaderExtProps {
  totalRecords: number;
  moduleTemplate: string;
  grid: AgGridReact<unknown>;
  setIsMultiColumnFilter?: React.Dispatch<React.SetStateAction<boolean>>;
  currentFilterModel?: unknown;
  handleExportCsvOrExcel?: (fileType: string) => void;
  gridSizeClass?: string;
  handleWordWrap?: () => void;
  rowData?: any;
  tabName?: any;
  originalScheduleList?: any;
  setSelectedScheduleList?: any;
  showEmail?: boolean;
  aggridName?: any;
  excelName?: any;
  gridApi?: any;
  hideExcel?: boolean;
  showNote?: boolean;
}
const TemplateModal = lazy(() => import('./TemplateModal'));
const ModalDeleteList = lazy(() => import('./ModalDeleteList'));

const GridHeaderExt: React.FC<GridHeaderExtProps> = memo(
  ({
    totalRecords,
    moduleTemplate,
    grid,
    setIsMultiColumnFilter,
    currentFilterModel,
    handleExportCsvOrExcel,
    gridSizeClass = 'grid-height-auto',
    handleWordWrap,
    rowData,
    tabName,
    originalScheduleList,
    setSelectedScheduleList,
    showEmail,
    aggridName,
    excelName,
    gridApi,
    hideExcel,
    showNote,
  }) => {
    const dispatch = useAppDispatch();
    const { firstGridTemplateDetail, gridTemplates } = useAppSelector(
      (state) => state.templateAggrid,
    );
    const { roleScope } = useAppSelector((state) => state.auth.user);
    const element = document.getElementById(
      `agGridTableTheme${moduleTemplate}`,
    );
    const [isModalVisible, setIsModalVisible] = useState(false);

    useEffect(() => {
      const handleFullscreenChange = () => {
        if (!document.fullscreenElement) {
          document.getElementById(`tableGrid${moduleTemplate}`).className =
            `ag-theme-alpine w-full ${gridSizeClass}`;
        }
      };
      document.addEventListener('fullscreenchange', handleFullscreenChange);

      return () => {
        document.removeEventListener(
          'fullscreenchange',
          handleFullscreenChange,
        );
      };
    }, [gridSizeClass, moduleTemplate]);

    const [openModal, setOpenModal] = useState(false);
    const [openModalDelete, setOpenModalDelete] = useState(false);
    const [firstLoad, setFirstLoad] = useState(true);
    const [titleModal, setTitleModal] = useState('');
    const [templateId, setTemplateId] = useState('');

    const templateSelected = useMemo(() => {
      if (gridTemplates?.[moduleTemplate] && templateId) {
        return gridTemplates?.[moduleTemplate].data.find(
          (item) => item.id === templateId,
        );
      }
    }, [gridTemplates, moduleTemplate, templateId]);

    const { templateOptions } = useTemplateAgGrid({
      moduleTemplate,
      setOpenModal,
      setTitleModal,
      setOpenModalDelete,
      element,
      grid,
      gridApi,
      setIsMultiColumnFilter,
      templateSelected,
      currentFilterModel,
      handleExportCsvOrExcel,
      handleWordWrap,
      rowData,
      excelName,
      hideExcel,
    });

    const handleSetTemplateID = useCallback(
      (id: string) => {
        setTemplateId(id);
        dispatch(
          fetchDetailTemplateAction({
            id,
            onSuccess: (response: TemplateDetail) => {
              const template = JSON.parse(response.template);
              const templateState = template.columns.map((item) => ({
                ...item,
                hide: !!item?.hide,
              }));
              grid?.api?.setFilterModel(template.filterModel);
              grid?.columnApi?.applyColumnState({
                state: templateState,
                applyOrder: true,
              });
            },
          }),
        );
      },
      [dispatch, grid],
    );

    useEffect(() => {
      setTemplateId(firstGridTemplateDetail?.[moduleTemplate]?.id);
      if (firstGridTemplateDetail?.[moduleTemplate] && grid) {
        const template = JSON.parse(
          firstGridTemplateDetail?.[moduleTemplate].template,
        );
        grid?.api?.setFilterModel(template.filterModel);
        grid?.columnApi?.applyColumnState({
          state: template.columns,
          applyOrder: true,
        });
        setFirstLoad(false);
      }
      if (gridTemplates?.[moduleTemplate]?.data?.length === 0 && !firstLoad) {
        grid?.columnApi.resetColumnState();
      }
    }, [
      firstGridTemplateDetail,
      firstLoad,
      grid,
      gridTemplates,
      moduleTemplate,
    ]);

    const isRemoveAction = useCallback(
      (type) => {
        return (
          (type === TemplateType.Global && roleScope !== 'User') ||
          type === TemplateType.Template
        );
      },
      [roleScope],
    );

    const deleteTemplate = useCallback(
      (id) => {
        const params = [id];
        dispatch(
          deleteTemplateAction({
            ...params,
            onSuccess: (message: string) => toastSuccess(message),
          }),
        );
      },
      [dispatch],
    );

    const renderTemplate = useCallback(
      (template: ItemTemplate) => (
        <div
          {...accessibleOnClick(
            () => handleSetTemplateID(template.id), // Pass the click handler
          )}
          className={cx('max-h-[20px] flex items-center hover:cursor-pointer', {
            'bg-grey-200': template.id !== templateId,
            'bg-primary':
              template.id === templateId &&
              template.type === TemplateType.Template,
            'bg-green-500':
              template.id === templateId &&
              template.type === TemplateType.Global,
            'bg-grey-200 border-green-400 border-[2px]':
              template.type === TemplateType.Global &&
              template.id !== templateId,
          })}
        >
          <div className="font-medium"> {template.name}</div>
          {isRemoveAction(template.type) && (
            <div
              {...accessibleOnClick(
                () => deleteTemplate(template.id), // Pass the click handler
              )}
            >
              <img
                className="w-[14px] h-[14px] "
                src={icCloseCircle}
                alt="ic-close-modal"
              />
            </div>
          )}
        </div>
      ),
      [deleteTemplate, handleSetTemplateID, isRemoveAction, templateId],
    );

    // Open Modal
    const showModal = () => {
      setIsModalVisible(true);
    };
    const isTabNotPTP = tabName === 'vessel' || tabName === 'port';

    return (
      <div className={'grid-header-extension'}>
        {!aggridName && isTabNotPTP && (
          <div className="text-[7px] flex gap-1 font-semibold">
            <img src={icTooltip} alt="icInfoCircle" className="h-2 w-2" />
            {` `}Click on the record to view schedule details{` `}
            <img src={icTooltip} alt="icInfoCircle" className="h-2 ml-4 w-2" />
            {` `}
            The schedule is subject to change. Please check regularly.{` `}
          </div>
        )}
        {tabName === 'ptp' && rowData?.[0]?.From_Port && (
          <div className="text-[7px] flex gap-1 font-semibold">
            {rowData?.[0]?.From_Port}{' '}
            <div className="flex justify-center items-center">
              <ArrowRightOutlined />
            </div>{' '}
            {rowData?.[0]?.To_Port}
            <img src={icTooltip} alt="icInfoCircle" className="h-2 w-2" />{' '}
            <span>Click on the record to view schedule details</span>
            <img
              src={icTooltip}
              alt="icInfoCircle"
              className="h-2 w-2 ml-4"
            />{' '}
            <span>
              The schedule is subject to change. Please check regularly.
            </span>
          </div>
        )}
        {!showNote && (
          <div className="text-[9px] font-medium text-blue-950">
            {aggridName}
          </div>
        )}
        {showNote && (
          <div className="text-[7px] flex gap-1 items-center font-semibold">
            <div className="text-[9px] mr-3 font-medium text-blue-950">
              {aggridName}
            </div>
            <img src={icTooltip} alt="icInfoCircle" className="h-2 w-2" />
            {` `}Click on the record to view schedule details{` `}
            <img src={icTooltip} alt="icInfoCircle" className="h-2 ml-4 w-2" />
            {` `}
            The schedule is subject to change. Please check regularly.{` `}
          </div>
        )}
        <div className="flex">
          {gridTemplates?.[moduleTemplate]?.data.map((item) => (
            <div key={uniqueId()}>{renderTemplate(item)}</div>
          ))}
        </div>
        <div
          className={'flex gap-1'}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span className={'font-bold text-[12px]'}>
            Total Records : {totalRecords}
          </span>
          {templateOptions.map((item) => (
            <div key={uniqueId()} {...accessibleOnClick(item.onClick)}>
              <div className="flex flex-col items-center w-[15px] hover:cursor-pointer">
                <Tooltip placement="top" title={item.label}>
                  <img
                    src={item.icon}
                    alt="feat"
                    className="w-[18px] h-[18px]"
                  />
                </Tooltip>
              </div>
            </div>
          ))}

          {showEmail && (
            <Space>
              <Tooltip placement="top" title="Full Screen">
                <img
                  src={FullscreenAgGrid}
                  className={'w-[18px] h-[18px] cursor-pointer'}
                  alt="icon"
                  {...accessibleOnClick(async (e) => {
                    e.stopPropagation(); // Optional: Stop propagation if necessary
                    if (!document.fullscreenElement) {
                      await element?.requestFullscreen();
                      document.getElementById(
                        `tableGrid${moduleTemplate}`,
                      ).className =
                        'ag-theme-alpine w-full h-[calc(100vh-30px)]';
                    } else {
                      await document?.exitFullscreen();
                    }
                  })}
                />
              </Tooltip>
            </Space>
          )}
          {/* {showEmail && (
            <Space>
              <Tooltip placement="topLeft" title="Send Mail">
                <img
                  src={icMail}
                  className={'w-[14px] h-[14px] cursor-pointer'}
                  alt="Send Mail"
                  {...accessibleOnClick(showModal)}
                />
              </Tooltip>
            </Space>
          )} */}
        </div>
        <SendMailModal
          setSelectedScheduleList={setSelectedScheduleList}
          originalScheduleList={originalScheduleList}
          setIsModalVisible={setIsModalVisible}
          isModalVisible={isModalVisible}
          rowData={rowData}
          moduleName="Schedule_Grid"
          grid={grid}
        />
        <Suspense fallback={false}>
          <TemplateModal
            open={openModal}
            setOpen={setOpenModal}
            title={titleModal}
            currentFilterModel={currentFilterModel}
            grid={grid}
            moduleTemplate={moduleTemplate}
          />
          <ModalDeleteList
            open={openModalDelete}
            setOpen={setOpenModalDelete}
            moduleTemplate={moduleTemplate}
          />
        </Suspense>
      </div>
    );
  },
);
export default GridHeaderExt;
