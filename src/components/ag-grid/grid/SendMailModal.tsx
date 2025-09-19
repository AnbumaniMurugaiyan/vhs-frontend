import { requestWithJwt } from '@/api/request';
import {
  icCloseCircle,
  icInfoCircleGray,
  icSolverLogo2,
} from '@/assets/images';
import InputWithTags from '@/components/input-with-tags/InputWithTags';
import { columnRenameMapping, validateEmail } from '@/constants/common.const';
import { accessibleHover } from '@/helpers/accesibleOnClick.helper';
import { toastError, toastSuccess } from '@/helpers/notification.helper';
import CarrierFilter from '@/pages/schedule/CarrierFilter';
import { useAppSelector } from '@/store';
import { Button, Modal } from 'antd';
import { createRef, useState } from 'react';
import Draggable from 'react-draggable';

type SheetData = {
  sheetName: string;
  headers: string[];
  values: any[][];
};

const SendMailModal = ({
  originalScheduleList = null,
  setSelectedScheduleList = null,
  setIsModalVisible,
  isModalVisible,
  rowData = [],
  moduleName = 'schedule',
  grid = null,
  gridApis = null,
  fileNames = null,
  filteredRowData = null,
}) => {
  const user: any = useAppSelector((state) => state.auth.user);
  const [disabled, setDisabled] = useState(true);
  const [emailList, setEmailList] = useState([]);
  const [disableSendButton, setDisableSendButton] = useState(false);

  const userEmail = user?.email;
  const username = user?.full_name;

  const shouldIncludeIndex = (index: number) => index === 1 || index === 2;

  function extractSheetData(
    api: (typeof gridApis)[number] | undefined,
    index: number,
  ): SheetData | null {
    if (!api?.current || !shouldIncludeIndex(index)) return null;
    const data = api.current.props.rowData;
    const rowData = filteredRowData(data, index);
    if (rowData.length === 0) return null;
    const headers = Object.keys(rowData[0]);
    const values = rowData.map((item) => headers.map((header) => item[header]));

    return {
      sheetName: fileNames[index],
      headers,
      values,
    };
  }

  const processGridApisData = (): SheetData[] => {
    if (!gridApis) return [];

    return gridApis
      .map((api, idx) => extractSheetData(api, idx))
      .filter((sheet): sheet is SheetData => sheet !== null);
  };

  const processSingleGridData = () => {
    const newData = [];

    if (rowData?.length) {
      const allColumns = grid?.columnApi?.columnModel?.displayedColumns?.map(
        (item) => item?.colId,
      );
      const excludeColumns = allColumns?.filter((item) => item);

      const headers =
        moduleName === 'Schedule_Grid'
          ? excludeColumns.map((col) => columnRenameMapping?.[col] || col)
          : Object.keys(rowData[0]);

      let values = [];

      if (moduleName === 'Schedule_Grid') {
        grid?.api?.forEachNode((node) => {
          const rowsData = excludeColumns?.map((col) =>
            node?.data ? node?.data?.[col] || '' : '',
          );
          values.push(rowsData);
        });
      } else {
        values = rowData.map((item) => headers.map((header) => item[header]));
      }

      newData.push({
        sheetName: 'Schedule-Data',
        headers,
        values,
      });
    }

    return newData;
  };

  const getValidEmailRecipients = () => {
    const invalidEmails = emailList
      ?.filter((data) => data?.value !== '')
      ?.filter((email) => !validateEmail(email.value));

    if (invalidEmails?.length > 0) {
      toastError('Enter a valid email address');
      return null;
    }

    return emailList
      ?.filter((data) => data?.value !== '' && validateEmail(data.value))
      ?.map((item) => item?.value);
  };

  const sendEmailWithExcel = async () => {
    try {
      let newData = [];

      if (gridApis) {
        newData = processGridApisData();
      } else {
        newData = processSingleGridData();
      }

      const cc = getValidEmailRecipients();
      if (cc === null) return;

      const payload = {
        data: newData,
        email: userEmail,
        name: username,
        cc,
      };

      const response: any = await requestWithJwt.post(
        '/auth/send-schedule-email/',
        payload,
      );

      if (response?.status === 'success') {
        toastSuccess('Email Sent Successfully');
        handleCancel();
      }
    } catch (error) {
      console.error('Failed to send email:', error);
    }
  };

  // Close Modal
  const handleCancel = () => {
    setIsModalVisible(false);
    setEmailList([]); // Reset email list when modal closes
  };

  // Handle email list changes
  const handleEmailChange = (emails) => {
    setEmailList(emails);
  };

  const handleOk = () => {
    setIsModalVisible(false);
    sendEmailWithExcel();
  };

  const [bounds, setBounds] = useState({
    left: 0,
    top: 0,
    bottom: 0,
    right: 0,
  });

  const draggleRef = createRef<HTMLDivElement>();
  const onStart = (_, uiData) => {
    const { clientWidth, clientHeight } = window.document.documentElement;
    const targetRect = draggleRef.current?.getBoundingClientRect();
    if (!targetRect) return;
    setBounds({
      left: -targetRect.left + uiData.x,
      right: clientWidth - (targetRect.right - uiData.x),
      top: -targetRect.top + uiData.y,
      bottom: clientHeight - (targetRect.bottom - uiData.y),
    });
  };

  const modalRenderer = (modal) => (
    <Draggable
      disabled={disabled}
      bounds={bounds}
      onStart={(event, uiData) => onStart(event as MouseEvent, uiData)}
    >
      <div ref={draggleRef} className="rounded-lg shadow-2xl">
        {modal}
      </div>
    </Draggable>
  );

  return (
    <Modal
      title={
        <div
          className="flex items-center justify-between w-full cursor-move bg-[#3B9FF3] text-white px-5 py-1 rounded-t-lg shadow-md"
          {...accessibleHover(
            () => disabled && setDisabled(false), // onHover handler
            () => setDisabled(true), // onLeave handler
            0, // Optional tabIndex (defaults to 0 if not provided)
          )}
        >
          <span className="text-[10px]  font-semibold">Send Mail</span>
          <button
            className="text-white hover:text-gray-300 transition-colors duration-200"
            onClick={() => setIsModalVisible(!isModalVisible)}
          >
            <img src={icCloseCircle} alt="Close" className="w-5 h-5" />
          </button>
        </div>
      }
      open={isModalVisible}
      onOk={handleOk}
      width={'80%'}
      style={{ top: 30 }}
      onCancel={handleCancel}
      maskClosable={true}
      cancelButtonProps={{ hidden: true }}
      okButtonProps={{ hidden: true }}
      mask={false}
      closable={false}
      footer={[
        <Button key="cancel" className="mr-2 mb-2" onClick={handleCancel}>
          Cancel
        </Button>,
        <Button
          key="send"
          className="mr-6 mb-2"
          type="primary"
          onClick={sendEmailWithExcel}
          disabled={disableSendButton}
        >
          Send
        </Button>,
      ]}
      modalRender={modalRenderer}
      styles={{
        body: {
          maxHeight: 'calc(100vh - 100px)',
          minHeight: '50px',
          overflowY: 'auto',
          padding: 0,
        },
      }}
    >
      <div className="px-6 pb-3">
        <img className="mx-auto w-24 sm:w-36" src={icSolverLogo2} alt="Logo" />
        <div className="text-[10px] flex font-bold items-center space-x-1">
          <span>CC</span>
          <img
            src={icInfoCircleGray}
            alt="icInfoCircle"
            className="h-3 mb-0.5 w-3"
          />
          <span className="text-[#a9a4a3]">Optional</span>
        </div>
        <InputWithTags
          listTags={emailList}
          onChange={handleEmailChange}
          placeholder="Enter CC"
        />
        {moduleName === 'Schedule_Grid' && (
          <CarrierFilter
            originalScheduleList={originalScheduleList}
            setSelectedScheduleList={setSelectedScheduleList}
            setDisableSendButton={setDisableSendButton}
          />
        )}
      </div>
    </Modal>
  );
};

export default SendMailModal;
