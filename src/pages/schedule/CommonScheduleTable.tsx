import { icCloseCircle } from '@/assets/images';
import { PrlLoading } from '@/components';
import AgGridClientSide from '@/components/ag-grid/AgGridClientSide';
import { ColDef } from 'ag-grid-community';
import 'ag-grid-enterprise';
import { Modal } from 'antd';
import { createRef, useCallback, useEffect, useMemo, useState } from 'react';
import Draggable from 'react-draggable';
import { useMediaQuery } from 'react-responsive';
import '../home/home.scss';
import './custom-tab.scss';
import './schedule-detail.scss';
import './schedule.scss';
import ScheduleDiv from './ScheduleDiv';
import PortCodeDisplay from './search-by-point-to-point/PortCodeDisplay';

import {
  capitalizeFirstLetter,
  getPlanningMessage,
  parseDMS,
} from '@/constants/common.const';
import { accessibleHover } from '@/helpers/accesibleOnClick.helper';
import PortDetail from './port-details/PortDetail';
import { requestWithJwt } from '@/api/request';

export default function CommonScheduleTable({
  loading,
  searchLoading,
  selectedScheduleList,
  isApiCalled,
  tabName,
  originalScheduleList,
  setSelectedScheduleList,
  gridRef,
  moduleTemplate,
  excelName,
}) {
  const [rowData, setRowData] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [fullPorts, setFullPorts] = useState(null);
  const [ptpLoading, setPtpLoading] = useState(false);
  const [disabled, setDisabled] = useState(true);
  const [currentRecordIndex, setCurrentRecordIndex] = useState(0);

  const [portInformation, setPortInformation] = useState(null);
  const [portCode, setPortCode] = useState();

  const [bounds, setBounds] = useState({
    left: 0,
    top: 0,
    bottom: 0,
    right: 0,
  });

  // Helper function to format intermediate ports
  const formatIntermediatePorts = useCallback((ports) => {
    if (!Array.isArray(ports)) return ports; // Retain the string if it's not an array

    return ports.map((detail) => ({
      ...detail,
      Arrival_Date: detail.Arrival_Date,
      Departure_Date: detail.Departure_Date,
    }));
  }, []);

  // Helper function to format the entire data
  const formatDatesInData = useCallback(
    (data) => {
      if (!Array.isArray(data)) return [];

      return data.map((item) => ({
        ...item,
        From_Port_Arrival_Date: item.From_Port_Arrival_Date,
        To_Port_Departure_Date: item.To_Port_Departure_Date,
        From_Port_Departure_Date: item.From_Port_Departure_Date,
        To_Port_Arrival_Date: item.To_Port_Arrival_Date,
        Intermediate_Ports: formatIntermediatePorts(item.Intermediate_Ports),
      }));
    },
    [formatIntermediatePorts],
  );

  useEffect(() => {
    if (selectedScheduleList) {
      const formattedData = formatDatesInData(selectedScheduleList);
      setRowData(formattedData);
    }
  }, [selectedScheduleList, setRowData, formatDatesInData]);

  const onGridReady = useCallback(async () => {
    setRowData(selectedScheduleList || []);
  }, [selectedScheduleList]);

  const hidePortInPTP = useCallback(
    (column) => {
      if (column === 'Destination' && tabName === 'ptp') {
        return true;
      }
      if (column === 'Origin' && (tabName === 'ptp' || tabName === 'port')) {
        return true;
      }
      return false;
    },
    [tabName],
  );

  const hidePortInVessel = useCallback(() => {
    if (tabName === 'vessel') {
      return true;
    }
    return false;
  }, [tabName]);

  const columnDefs = useMemo<ColDef[]>(
    () => [
      {
        field: 'Service',
        headerName: 'Service',
        sortable: true,
        filter: false,
        minWidth: 90,
        maxWidth: 90,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
      {
        field: 'Vessel_Name',
        headerName: 'Vessel Name',
        sortable: true,
        filter: true,
        minWidth: 100,
        maxWidth: 100,
        cellRenderer: 'vesselRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
        hide: hidePortInVessel(),
      },
      {
        field: 'Voyage',
        headerName: 'Voyage',
        sortable: true,
        filter: true,
        minWidth: 90,
        maxWidth: 90,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
      {
        field: 'Bound',
        headerName: 'Bound',
        sortable: true,
        filter: true,
        minWidth: 80,
        maxWidth: 80,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
      {
        field: 'From_Port',
        headerName: 'Origin',
        sortable: true,
        filter: false,
        minWidth: 90,
        maxWidth: 90,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
        hide: hidePortInPTP('Origin'),
      },
      {
        field: 'From_Port_Terminal',
        headerName: 'Org Terminal',
        sortable: true,
        filter: false,
        minWidth: 120,
        maxWidth: 120,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
      {
        field: 'From_Port_Departure_Date',
        headerName: 'Sailing Date',
        sortable: true,
        filter: true,
        minWidth: 120,
        maxWidth: 120,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
      {
        field: 'To_Port',
        headerName: 'Destination',
        sortable: true,
        filter: false,
        minWidth: 100,
        maxWidth: 100,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
        hide: hidePortInPTP('Destination'),
      },
      {
        field: 'To_Port_Terminal',
        headerName: 'Dest Terminal',
        sortable: true,
        filter: false,
        minWidth: 130,
        maxWidth: 130,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },

      {
        field: 'To_Port_Arrival_Date',
        headerName: 'Arrival Date',
        sortable: true,
        filter: true,
        minWidth: 120,
        maxWidth: 120,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
      {
        field: 'Total_Transit_Days',
        headerName: 'Transit Days',
        sortable: true,
        filter: true,
        minWidth: 100,
        maxWidth: 100,
        resizable: true, // Allow resizing
        pivot: true,
      },
      {
        field: 'Operator_Code',
        headerName: 'Carrier',
        sortable: true,
        filter: false,
        minWidth: 80,
        maxWidth: 80,
        cellRenderer: 'logoRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
    ],
    [hidePortInPTP, hidePortInVessel],
  );

  const isMobile = useMediaQuery({
    query: '(max-width: 768px)',
  });

  const size: any = isMobile ? 'h-[calc(100vh)]' : 'h-[calc(100vh-130px)]';

  const fullPortDetails = async ({ selectedData }) => {
    if (tabName === 'ptp' && selectedData?.Transport_Mode === 'DIRECT') {
      return;
    }

    if (tabName === 'ptp') {
      setPtpLoading(true);
    }

    try {
      const {
        Voyage: voyage,
        vessel_code,
        Vessel_Code,
        Transport_Mode: i_d,
        Operator_Code: operator_code,
      } = selectedData;
      const vesselCode = vessel_code || Vessel_Code;

      const queryParams = new URLSearchParams({
        voyage,
        vessel_code: vesselCode,
        i_d,
        operator_code,
      }).toString();

      const endpoint =
        tabName === 'ptp' ? 'point-to-point-listing' : 'port-schedule-listing';
      const response = await requestWithJwt.get(
        `/auth/api/${endpoint}/?${queryParams}`,
      );
      if (tabName === 'ptp') {
        setFullPorts(response[0]);
        setPtpLoading(false);
      } else {
        setSelectedRowData(response?.[0]);
        setIsModalVisible(Boolean(response?.[0]));
      }
    } catch (error) {
      console.error('Error fetching port list:', error);
      if (tabName === 'ptp') {
        setPtpLoading(false);
      }
    }
  };

  const handlePreviousRecord = async () => {
    if (currentRecordIndex > 0) {
      const prevIndex = currentRecordIndex - 1;
      const prevData = rowData[prevIndex];
      const selectedData = prevData;
      setCurrentRecordIndex(prevIndex);
      setPortCode(null);
      setPortInformation(null);

      switch (tabName) {
        case 'ptp':
          setSelectedRowData(prevData);
          setIsModalVisible(true);
          if (prevData?.Transport_Mode === 'INTER') {
            fullPortDetails({ selectedData });
          }
          break;

        case 'vessel':
          setSelectedRowData(prevData);
          setIsModalVisible(true);
          break;

        case 'port':
          if (prevData?.Transport_Mode === 'DIRECT') {
            setIsModalVisible(true);
            setSelectedRowData(prevData);
          } else {
            fullPortDetails({ selectedData });
          }
          break;

        default:
          // Do nothing or add any fallback logic if necessary
          break;
      }
    }
  };

  const handleNextRecord = async () => {
    if (currentRecordIndex < rowData.length - 1) {
      const nextIndex = currentRecordIndex + 1;
      const nextData = rowData[nextIndex];
      const selectedData = nextData;
      setCurrentRecordIndex(nextIndex);
      setPortCode(null);
      setPortInformation(null);

      switch (tabName) {
        case 'ptp':
          setSelectedRowData(nextData);
          setIsModalVisible(true);
          if (nextData?.Transport_Mode === 'INTER') {
            fullPortDetails({ selectedData });
          }
          break;

        case 'vessel':
          setSelectedRowData(nextData);
          setIsModalVisible(true);
          break;

        case 'port':
          if (nextData?.Transport_Mode === 'DIRECT') {
            setIsModalVisible(true);
            setSelectedRowData(nextData);
          } else {
            fullPortDetails({ selectedData });
          }
          break;

        default:
          // Do nothing or add any fallback logic if necessary
          break;
      }
    }
  };

  const onRowClicked = (e) => {
    setPortInformation(null);
    setPortCode(null);
    const selectedData = e?.data;
    const isOperatorColumn = e?.colDef?.field === 'Operator_Code';

    // Skip functionality for the "Operator" column
    if (isOperatorColumn) {
      return;
    }

    if (selectedData !== undefined) {
      // Find index of clicked row
      const index = rowData.findIndex(
        (row) =>
          row.Voyage === selectedData.Voyage &&
          row.Vessel_Name === selectedData.Vessel_Name &&
          row.From_Port === selectedData.From_Port &&
          row.To_Port === selectedData.To_Port
      );
      setCurrentRecordIndex(index);

      switch (tabName) {
        case 'ptp':
          setSelectedRowData(selectedData);
          setIsModalVisible(true);
          if (selectedData?.Transport_Mode === 'INTER') {
            fullPortDetails({ selectedData });
          }
          break;

        case 'vessel':
          setSelectedRowData(selectedData);
          setIsModalVisible(true);
          break;

        case 'port':
          if (selectedData?.Transport_Mode === 'DIRECT') {
            setIsModalVisible(true);
            setSelectedRowData(selectedData);
          } else {
            fullPortDetails({ selectedData });
          }
          break;

        default:
          // Do nothing or add any fallback logic if necessary
          break;
      }
    }
  };

  const handleOk = () => {
    setIsModalVisible(false);
    setPortInformation(null);
    setPortCode(null);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  useEffect(() => {
    if (portCode) {
      requestWithJwt
        .get(`/auth/get-port-details/?port_code=${portCode}`)
        .then((response) => {
          const data: any = response;
          const { latitude, longitude } = data;
          // If latitude and longitude exist in DMS format, convert them to decimal
          if (/[NSWE]/.test(latitude) && /[NSWE]/.test(longitude)) {
            data.decimal_Latitude = parseDMS(latitude);
            data.decimal_Longitude = parseDMS(longitude);
          } else {
            data.decimal_Latitude = latitude;
            data.decimal_Longitude = longitude;
          }
          setPortInformation(data);
        })
        .catch((error) => {
          console.error('Error fetching port details:', error);
        });
    }
  }, [setPortInformation, portCode]);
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

  let computedExcelName = excelName;

  if (tabName === 'ptp' && rowData?.[0]?.From_Port) {
    computedExcelName = `${capitalizeFirstLetter(rowData[0].From_Port)}-${capitalizeFirstLetter(rowData[0].To_Port)}`;
  }

  return (
    <div className="w-screen">
      {isApiCalled && (
        <AgGridClientSide
          tabName={tabName}
          gridRef={gridRef}
          gridApi={gridRef}
          columnDefs={columnDefs}
          originalScheduleList={originalScheduleList}
          setSelectedScheduleList={setSelectedScheduleList}
          gridSize={size}
          fetchRowData={onGridReady}
          rowData={rowData}
          onRowClicked={onRowClicked}
          moduleTemplate={moduleTemplate}
          isLoading={loading || searchLoading} // Pass loading state to control the spinner
          showEmail
          excelName={computedExcelName}
        />
      )}
      {!isApiCalled && (
        <div
          className={`bg-white border border-gray-200 text-center flex justify-center items-center w-full ${size} `}
        >
          {loading || searchLoading ? (
            <div>
              <div>
                <PrlLoading isLoading={loading || searchLoading} />
              </div>
              <div className="text-blue-500">
                Fetching schedules, please wait...
              </div>
            </div>
          ) : (
            <span className="text-[13px]">{getPlanningMessage(tabName)}</span>
          )}
        </div>
      )}
      {rowData && (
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
              <span className="text-[10px]  font-semibold">
                Schedule Details
              </span>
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
          footer={null}
          modalRender={modalRenderer}
          styles={{
            body: {
              maxHeight: 'calc(100vh - 85px)',
              minHeight: '120px',
              overflowY: 'auto',
              padding: 0,
            },
          }}
        >
          <ScheduleDiv
            showInBetween={selectedRowData?.Transport_Mode !== 'DIRECT'}
            selectedRowData={selectedRowData}
            setSelectedScheduleList={setSelectedScheduleList}
            originalScheduleList={originalScheduleList}
            setPortCode={setPortCode}
            onPreviousClick={handlePreviousRecord}
            onNextClick={handleNextRecord}
            hasPrevious={currentRecordIndex > 0}
            hasNext={currentRecordIndex < rowData.length - 1}
            currentIndex={currentRecordIndex}
            totalRecords={rowData.length}
          />

          {tabName === 'ptp' && fullPorts?.Transport_Mode == 'INTER' && (
            <PortCodeDisplay
              portData={fullPorts}
              loading={ptpLoading}
              setPortCode={setPortCode}
            />
          )}
          {portCode && portInformation && (
            <PortDetail portInformation={portInformation} />
          )}
        </Modal>
      )}
    </div>
  );
}
