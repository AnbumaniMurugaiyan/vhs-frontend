import ErrorMessage from '@/components/ErrorMessage';
import { PrlSelect } from '@/components/form-fields';
import * as XLSX from 'xlsx';
import {
  getGridHeight,
  parseDMS,
  sortByTransitTime,
} from '@/constants/common.const';
import { DownloadOutlined, MailOutlined } from '@ant-design/icons';
import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Row, Modal } from 'antd';
import {
  createRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';
import '../../home/home.scss';
import '../custom-tab.scss';
import '../schedule-detail.scss';
import '../schedule.scss';
import AgGridClientSide from '@/components/ag-grid/AgGridClientSide';
import { useMediaQuery } from 'react-responsive';
import { ColDef } from 'ag-grid-community';
import './service.scss';
import './grid.scss';
import { PrlButton } from '@/components';
import SendMailModal from '@/components/ag-grid/grid/SendMailModal';
import dayjs from 'dayjs';
import { toastError } from '@/helpers/notification.helper';
import ScheduleDiv from '../ScheduleDiv';
import PortDetail from '../port-details/PortDetail';
import Draggable from 'react-draggable';
import { icCloseCircle } from '@/assets/images';
import { accessibleHover } from '@/helpers/accesibleOnClick.helper';
import { requestWithJwt } from '@/api/request';
import { useRegionsOptions } from '@/hooks/useRegionsOptions';

// Validation schema using Yup
const schema = yup.object().shape({
  regions: yup.string().required('Regions is required.'),
  serviceName: yup.string().required('Service Name is required.'),
});

const HomeDataByService = () => {
  const gridRefPartneredService = useRef(null);
  const gridRefPartneredServiceModal = useRef(null);
  const gridRefVesselDetail = useRef(null);
  const gridRefVesselScheduleDetail = useRef(null);
  const gridRefPortRotationA = useRef(null);
  const gridRefPortRotationB = useRef(null);
  const gridRefPortRotationC = useRef(null);
  const gridRefPortRotationD = useRef(null);

  const [serviceRouteOption, setServiceRouteOption] = useState<any[]>([]);
  const [routeDetails, setRouteDetails] = useState(null);
  const [rotationData, setRotationData] = useState({});
  const [rotationBound, setRotationBound] = useState<string[]>([]);

  const [vesselDetails, setVesselDetails] = useState<any[]>([]);
  const [dataAvailable, setDataAvailable] = useState(false);

  // Parse the query parameters into an object
  const [loading, setLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const [showPartnerModal, setShowPartnerModal] = useState(false);

  const [vesselScheduleList, setVesselScheduleList] = useState(null);
  const [vesselCode, setVesselCode] = useState(null);
  const [vesselName, setVesselName] = useState(null);

  const [selectedRowData, setSelectedRowData] = useState(null);

  const [disabled, setDisabled] = useState(true);

  const [portInformation, setPortInformation] = useState(null);
  const [portCode, setPortCode] = useState();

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

  const defaultValues = {
    regions: '',
    serviceName: '',
  };

  const {
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver<any>(schema),
    defaultValues,
  });

  // Get watched values once (avoids inline watch() calls)
  const selectedRegion = watch('regions');
  const selectedService = watch('serviceName');

  const { data: regionsOption } = useRegionsOptions();

  useEffect(() => {
    if (selectedRegion !== '') {
      requestWithJwt
        .get(`/auth/service-routes/?origin_region=${selectedRegion}`)
        .then((data: any) =>
          setServiceRouteOption(
            data?.routes?.map((item) => ({
              label: item.name,
              value: item.route_id,
            })) || [],
          ),
        )
        .catch(console.error);
    }
  }, [selectedRegion]);
  // Reset service when region changes
  useEffect(() => {
    setValue('serviceName', '');
    setServiceRouteOption([]);
    setDataAvailable(false);
    setRouteDetails(null);
    setSelectedRowData(null);
    setVesselCode(null);
    setPortCode(null);
    setPortInformation(null);
    setVesselScheduleList(null);
  }, [selectedRegion, setValue]);

  // Fetch rotation data for the service route
  const fetchRotationDetails = useCallback(async () => {
    if (!selectedService) return;
    try {
      const response = await requestWithJwt.get(
        `/auth/rotation-data/?route_id=${selectedService}`,
      );
      const data = response;
      setRotationData(data);
      setRotationBound(Object.keys(data));
    } catch (error) {
      console.error('Error fetching port list:', error);
      throw error;
    } finally {
      setLoading(false);
      setSearchLoading(false);
    }
  }, [selectedService]);

  // Fetch vessel details for the service route
  const fetchVesselDetails = useCallback(async () => {
    if (!selectedService) return;
    try {
      const response: any = await requestWithJwt.get(
        `/auth/vessels-by-route/?route_id=${selectedService}`,
      );
      const data = response;
      const vessels = data?.vessels || [];
      setVesselDetails(vessels);
      const vessel_code = data?.vessels?.[0]?.vessel_code || null;
      const vessel_name = data?.vessels?.[0]?.vessel_name || null;
      setVesselCode(vessel_code);
      setVesselName(vessel_name);
    } catch (error) {
      console.error('Error fetching port list:', error);
      throw error;
    }
  }, [selectedService]);

  // Fetch service route details when a service is selected
  useEffect(() => {
    if (selectedService !== '') {
      requestWithJwt
        .get(`/auth/service-route/?route_id=${selectedService}`)
        .then((response) => {
          const data: any = response;
          // Assume API returns an array; we pick the first element
          setRouteDetails(data?.service_routes || {});
          const data_available =
            data?.service_routes?.[0]?.data_available || false;
          setDataAvailable(data_available);
          if (data_available) {
            fetchRotationDetails();
            fetchVesselDetails();
          }
        })
        .catch(console.error);
    }
  }, [fetchRotationDetails, fetchVesselDetails, selectedService]);

  const fetchDetails = useCallback(async () => {
    if (vesselCode) {
      try {
        const vessel_code = vesselCode;
        const frequency = '4';
        const departure_date = dayjs(new Date()).format('YYYY-MM-DD');

        const queryParams = new URLSearchParams({
          vessel_code,
          frequency,
          departure_date,
        }).toString();

        const response: any = await requestWithJwt.get(
          `/auth/api/vessel-schedule/?${queryParams}`,
        );

        const result = response;
        if (result?.message?.includes('No valid')) {
          toastError(result.message);
          console.warn('No routes found:', result.message);
          setVesselScheduleList(null);
          return;
        }

        const sortedRecords = sortByTransitTime(result || []);
        const filteredRecords = sortedRecords?.filter(
          (item) => item?.Total_Transit_Days > 0,
        );

        if (filteredRecords?.length === 0) {
          toastError(`Vessel Schedules not found in ${vesselName}`);
        }
        setVesselScheduleList(filteredRecords);
      } catch (error) {
        console.error('Error fetching routes:', { error });
        toastError(`An unexpected error occurred while fetching schedules.`);
      }
    }
  }, [vesselCode, vesselName]);
  useEffect(() => {
    fetchDetails();
  }, [fetchDetails, vesselCode]);

  useEffect(() => {
    setValue('serviceName', '');
    setDataAvailable(false);
  }, [selectedRegion, setValue]);

  useEffect(() => {
    setVesselScheduleList(null);
    setShowPartnerModal(false);
  }, [selectedService]);

  const onSubmit = useCallback(async (data: any) => {
    console.log('data', data);
  }, []);

  const onGridReady = useCallback(async () => {}, []);

  const isMobile = useMediaQuery({
    query: '(max-width: 768px)',
  });

  const serviceColumnDefs = useMemo<ColDef[]>(
    () => [
      {
        field: 'name',
        headerName: 'Name',
        sortable: true,
        filter: false,
        minWidth: 120,
        maxWidth: 120,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
      {
        field: 'operator',
        headerName: 'Operator',
        sortable: true,
        filter: true,
        minWidth: 120,
        maxWidth: 120,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
      {
        field: 'share',
        headerName: 'Share',
        sortable: true,
        filter: true,
        minWidth: 100,
        maxWidth: 100,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
      {
        field: 'vessels',
        headerName: 'Vessels',
        sortable: true,
        filter: true,
        minWidth: 90,
        maxWidth: 90,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
    ],
    [],
  );

  const boundColumnDefs = useMemo<ColDef[]>(
    () => [
      {
        field: 'locode',
        headerName: 'Port Code',
        sortable: true,
        filter: false,
        minWidth: 90,
        maxWidth: 90,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
      {
        field: 'name',
        headerName: 'Port Name',
        sortable: true,
        filter: true,
        minWidth: 100,
        maxWidth: 100,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
      {
        field: 'day_offset',
        headerName: 'Days',
        sortable: true,
        filter: true,
        minWidth: 90,
        maxWidth: 90,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
    ],
    [],
  );

  const vesselColumnDefs = useMemo<ColDef[]>(
    () => [
      {
        field: 'vessel_name',
        headerName: 'Vessel Name',
        sortable: true,
        filter: true,
        minWidth: 110,
        maxWidth: 110,
        cellRenderer: 'vesselHighlighter', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
      {
        field: 'Operator',
        headerName: 'Operator',
        sortable: true,
        filter: true,
        minWidth: 80,
        maxWidth: 80,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
      {
        field: 'Country',
        headerName: 'Country',
        sortable: true,
        filter: true,
        minWidth: 90,
        maxWidth: 90,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
      {
        field: 'Vessel_Age',
        headerName: 'Age',
        sortable: true,
        filter: true,
        minWidth: 70,
        maxWidth: 70,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
    ],
    [],
  );
  // Calculate route count
  const routeCount = routeDetails ? Object.keys(routeDetails)?.length : 0;

  // Calculate rotation counts dynamically
  const rotationCounts = rotationBound?.map(
    (bound) => Object.keys(rotationData?.[bound] || {}).length,
  );

  // Get the maximum count across route and all rotations
  const recordCount = Math.max(routeCount, ...rotationCounts);

  const size = isMobile ? 'h-[calc(50vh)]' : 'h-[calc(100vh-317px)]';
  const partnerServiceModalHeight = isMobile
    ? 'h-[calc(50vh)]'
    : 'h-[calc(100vh-377px)]';
  const portRotationTableHeight = getGridHeight({ recordCount });

  function formatValue(value) {
    if (value != null) {
      if (Array.isArray(value)) {
        return value.join(', ');
      }
      // Using toString() will result in "[object Object]" for plain objects.
      return value.toString() || 'N/A';
    }
    return 'N/A';
  }

  const boundARowData = rotationData[rotationBound[0]];
  const boundBRowData = rotationData[rotationBound[1]];
  const boundCRowData = rotationData[rotationBound[2]];
  const boundDRowData = rotationData[rotationBound[3]];

  const gridApis = useMemo(
    () => [
      gridRefPartneredService,
      gridRefVesselDetail,
      gridRefVesselScheduleDetail,
      gridRefPortRotationA,
      gridRefPortRotationB,
      gridRefPortRotationC,
      gridRefPortRotationD,
    ],
    [],
  );

  const fileNames = useMemo(
    () => [
      'Partnered-Service',
      'Vessel-Details',
      'Vessel-Schedule-Details',
      `Port-Rotation-(${rotationBound[0]})`,
      `Port-Rotation-(${rotationBound[1]})`,
      `Port-Rotation-(${rotationBound[2]})`,
      `Port-Rotation-(${rotationBound[3]})`,
    ],
    [rotationBound],
  );

  // List of column keys to skip
  const columnsToSkip = useMemo(
    () => [
      'data_available',
      'origin_locode',
      'vessel_code',
      'mmsi',
      'destination_locode',
      'key',
      'i_d',
      'vessel_code',
    ],
    [],
  );

  // Custom renaming rules
  const renameMap = useMemo(
    () => ({
      locode: 'Port Code',
      direction: 'Bound',
      day_offset: 'Days', // Custom renaming for specific keys
      From_Port: 'Origin',
      From_Port_Code: 'Origin Code',
      To_Port: 'Destination',
      To_Port_Code: 'Destination Code',
      From_Port_Departure_Date: 'Sailing Date',
      To_Port_Arrival_Date: 'Arrival Date',
      From_Port_Terminal: 'Origin Terminal',
      To_Port_Terminal: 'Destination Terminal',
      Total_Transit_Days: 'Transit Days',
      'ag-Grid-AutoColumn': 'Group',
    }),
    [],
  );

  // Custom order for Vessel Details
  const vesselDetailsOrder = useMemo(
    () => [
      'Vessel_Name',
      'Operator',
      'Country',
      'Type',
      'Year_Built',
      'Vessel_Age',
    ],
    [],
  );

  // Custom order for Vessel Details
  const vesselScheduleColumnsOrder = useMemo(
    () => [
      'Service',
      'Vessel_Name',
      'Voyage',
      'Bound',
      'Origin',
      'Origin Code',
      'Origin Terminal',
      'Sailing Date',
      'Destination',
      'Destination Code',
      'Destination Terminal',
      'Arrival Date',
      'Transit Days',
      'Operator_Code',
    ],
    [],
  );

  // Define a function to handle custom ordering if necessary
  const handleCustomOrder = (keys, row) => {
    const orderedRow = {};
    keys.forEach((key) => {
      if (row[key] !== undefined) {
        // Check if the key exists and has a value
        orderedRow[key] = row[key];
      }
    });
    return orderedRow;
  };

  // Function to rename a key based on the renameMap or format it
  const renameKey = useCallback(
    (key) => {
      return (
        renameMap[key] ||
        key
          .split('_')
          .map(
            (word) =>
              word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
          )
          .join('_')
      );
    },
    [renameMap],
  );

  // Function to filter and rename a single row
  const processRow = useCallback(
    (row) => {
      return Object.fromEntries(
        Object.entries(row)
          .filter(([key]) => !columnsToSkip.includes(key)) // Skip unwanted columns
          .map(([key, value]) => [renameKey(key), value]), // Rename keys
      );
    },
    [columnsToSkip, renameKey],
  );

  // Main function to process all rows and optionally reorder for Vessel Details
  const filteredRowData = useCallback(
    (rowData, index) => {
      const formattedRows = rowData?.map(processRow) || [];
      if (index === 1) {
        return formattedRows.map((row) =>
          handleCustomOrder(vesselDetailsOrder, row),
        );
      }
      if (index === 2) {
        return formattedRows.map((row) =>
          handleCustomOrder(vesselScheduleColumnsOrder, row),
        );
      }
      return formattedRows;
    },
    [processRow, vesselDetailsOrder, vesselScheduleColumnsOrder],
  );

  const handleExport = useCallback(() => {
    const workbook = XLSX.utils.book_new();

    gridApis?.forEach((api, index) => {
      if (api?.current !== null) {
        const data = api?.current?.props?.rowData;
        if (index === 1 || index === 2) {
          const rowData = filteredRowData(data, index);
          const worksheet = XLSX.utils.json_to_sheet(rowData);
          XLSX.utils.book_append_sheet(workbook, worksheet, fileNames[index]);
        }
      }
    });
    XLSX.writeFile(workbook, `SSS-Service-details.xlsx`);
  }, [fileNames, filteredRowData, gridApis]);

  const handleSendMailModal = () => {
    setIsModalVisible(true);
  };

  const content = useMemo(() => {
    return (
      <div>
        <div className="flex gap-2 bg-white">
          <div className="w-[320px] mt-1.5 border-t rounded-sm border-gray-200">
            <AgGridClientSide
              gridRef={gridRefPortRotationA}
              gridApi={gridRefPortRotationA}
              columnDefs={boundColumnDefs}
              gridSize={portRotationTableHeight}
              fetchRowData={onGridReady}
              rowData={boundARowData}
              excelName={`Port-Rotation-(${rotationBound[0]})`}
              moduleTemplate="Port_Rotation_A"
              showEmail={false}
              isLoading={loading || searchLoading} // Pass loading state to control the spinner
              aggridName={`Port Rotation (${rotationBound[0] || ''})`}
              hideExcel
            />
          </div>
          {rotationBound?.length > 1 && (
            <div className="w-[320px]  mt-1.5 border-t rounded-sm border-gray-200">
              <AgGridClientSide
                gridRef={gridRefPortRotationB}
                gridApi={gridRefPortRotationB}
                columnDefs={boundColumnDefs}
                aggridName={`Port Rotation (${rotationBound[1] || ''})`}
                gridSize={portRotationTableHeight}
                fetchRowData={onGridReady}
                rowData={boundBRowData}
                excelName={`Port-Rotation-(${rotationBound[1]})`}
                moduleTemplate="Port_Rotation_B"
                showEmail={false}
                isLoading={loading || searchLoading} // Pass loading state to control the spinner
                hideExcel
              />
            </div>
          )}
          {rotationBound?.length > 2 && (
            <div className="w-[320px] mt-1.5 border-t rounded-sm border-gray-200">
              <AgGridClientSide
                gridRef={gridRefPortRotationC}
                gridApi={gridRefPortRotationC}
                columnDefs={boundColumnDefs}
                aggridName={`Port Rotation (${rotationBound[2] || ''})`}
                gridSize={portRotationTableHeight}
                fetchRowData={onGridReady}
                rowData={boundCRowData}
                excelName={`Port-Rotation-(${rotationBound[2]})`}
                moduleTemplate="Port_Rotation_C"
                showEmail={false}
                isLoading={loading || searchLoading} // Pass loading state to control the spinner
                hideExcel
              />
            </div>
          )}
          {rotationBound?.length > 3 && (
            <div className="w-[320px] mt-1.5 border-t rounded-sm border-gray-200">
              <AgGridClientSide
                gridRef={gridRefPortRotationD}
                gridApi={gridRefPortRotationD}
                columnDefs={boundColumnDefs}
                aggridName={`Port Rotation (${rotationBound[3] || ''})`}
                gridSize={portRotationTableHeight}
                fetchRowData={onGridReady}
                rowData={boundDRowData}
                excelName={`Port-Rotation-(${rotationBound[3]})`}
                moduleTemplate="Port_Rotation_D"
                showEmail={false}
                isLoading={loading || searchLoading} // Pass loading state to control the spinner
                hideExcel
              />
            </div>
          )}
        </div>
      </div>
    );
  }, [
    boundARowData,
    boundBRowData,
    boundCRowData,
    boundColumnDefs,
    boundDRowData,
    loading,
    onGridReady,
    portRotationTableHeight,
    rotationBound,
    searchLoading,
  ]);

  const vesselScheduleColumnDefs = useMemo<ColDef[]>(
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
        minWidth: 110,
        maxWidth: 110,
        cellRenderer: 'vesselRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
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
        minWidth: 80,
        maxWidth: 80,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
      {
        field: 'From_Port_Departure_Date',
        headerName: 'Sailing Date',
        sortable: true,
        filter: true,
        minWidth: 100,
        maxWidth: 100,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
      },
      {
        field: 'To_Port',
        headerName: 'Dest',
        sortable: true,
        filter: false,
        minWidth: 80,
        maxWidth: 80,
        cellRenderer: 'cellRenderer', // Use the custom renderer
        resizable: true, // Allow resizing
        pivot: true,
        hide: false,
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
        headerName: 'Days',
        sortable: true,
        filter: true,
        minWidth: 70,
        maxWidth: 70,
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
    [],
  );

  const onRowClicked = (e) => {
    setVesselScheduleList(null);
    setVesselCode(null);
    setPortCode(null);
    setPortInformation(null);
    const vessel_code = e?.data?.vessel_code;
    const vessel_name = e?.data?.vessel_name;
    setVesselCode(vessel_code);
    setVesselName(vessel_name);
  };

  const onScheduleClicked = (e) => {
    const selectedData = e?.data;
    const vessel_code = e?.data?.vessel_code;
    const isVesselNameColumn = e?.colDef?.field === 'vessel_name';

    if (isVesselNameColumn) {
      setVesselCode(vessel_code);
      return;
    }

    if (selectedData !== undefined) {
      setPortCode(null);
      setPortInformation(null);
      setSelectedRowData(selectedData);
      setIsPopupVisible(true);
    }
  };

  const isValueSelected =
    selectedRegion !== '' &&
    selectedService !== '' &&
    dataAvailable &&
    routeDetails?.[0]?.data_available;

  const handleOk = () => {
    setIsPopupVisible(false);
    setPortInformation(null);
    setPortCode(null);
  };

  const handleCancel = () => {
    setIsPopupVisible(false);
  };

  const handleOkPartnerModal = () => {
    setShowPartnerModal(false);
    setPortInformation(null);
    setPortCode(null);
  };

  const handleCancelPartnerModal = () => {
    setShowPartnerModal(false);
  };

  useEffect(() => {
    const fetchPortDetails = async () => {
      if (portCode) {
        try {
          const response: any = await requestWithJwt.get(
            `/auth/get-port-details/?port_code=${portCode}`,
          );
          const data = response;
          const { latitude, longitude } = data;
          // If latitude and longitude exist in DMS format, convert them to decimal
          if (/[NSWE]/.test(latitude) && /[NSWE]/.test(longitude)) {
            data.decimal_Latitude = parseDMS(latitude);
            data.decimal_Longitude = parseDMS(longitude);
          } else {
            data.decimal_Latitude = latitude;
            data.decimal_Longitude = longitude;
          }
          // Set the port information in the state
          setPortInformation(data);
        } catch (error) {
          console.error('Error fetching port details:', error);
        }
      }
    };
    fetchPortDetails();
  }, [setPortInformation, portCode]);

  return (
    <div className="remove-column-aggrid min-h-[calc(100vh-65px)] bg-white">
      <div className="bg-white border border-gray-200 px-2">
        <form onSubmit={handleSubmit(onSubmit)}>
          <Row gutter={[12, 0]} align={'middle'}>
            {/* Origin */}
            <Col xs={24} sm={10} md={4}>
              <label
                htmlFor="loadPort"
                className="text-[#002E5B] font-bold text-[10px]"
              >
                Region
              </label>
              <Controller
                name="regions"
                control={control}
                render={({ field }) => (
                  <PrlSelect
                    {...field}
                    size="small"
                    className="w-full text-[10px]"
                    disabled={loading || searchLoading}
                    placeholder="Select Region"
                    options={regionsOption}
                  />
                )}
              />
              <ErrorMessage error={errors.regions} />
            </Col>

            {/* Destination */}
            {selectedRegion !== '' && (
              <Col xs={24} sm={10} md={4}>
                <label
                  htmlFor="route"
                  className="text-[#002E5B] font-bold text-[10px]"
                >
                  Service Route
                </label>
                <Controller
                  name="serviceName"
                  control={control}
                  render={({ field }) => (
                    <PrlSelect
                      {...field}
                      size="small"
                      className="w-full text-[10px]"
                      disabled={loading || searchLoading}
                      placeholder="Select Route"
                      options={serviceRouteOption}
                    />
                  )}
                />
                <ErrorMessage error={errors.serviceName} />
              </Col>
            )}
            {selectedRegion !== '' &&
              selectedService !== '' &&
              dataAvailable &&
              routeDetails?.[0]?.data_available && (
                <Col className="flex  " xs={24} sm={10} md={4}>
                  <PrlButton
                    className="w-[80px] mt-5 bg-white border border-primary-3 text-[#5f9df4] hover:text-[#5093f1] hover:bg-grey-100"
                    onClick={handleExport} // Apply accessibility utility
                  >
                    <DownloadOutlined />
                    <span className="text-[10px] px-1">Download</span>
                  </PrlButton>
                  <PrlButton
                    className="min-w-[80px] mt-5 ml-2 bg-white border border-primary-3 text-[#5f9df4] hover:text-[#5093f1] hover:bg-grey-100"
                    onClick={handleSendMailModal} // Apply accessibility utility
                  >
                    <MailOutlined />
                    <span className="text-[10px] px-1">Send Mail</span>
                  </PrlButton>
                  {/* <PrlButton
                    className="min-w-[100px] mt-5 ml-2 border border-primary-3 text-white bg-[#5093f1] hover:text-white hover:bg-[#3572c8]"
                    onClick={handleShowPartners} // Apply accessibility utility
                  >
                    <span className="text-[10px] px-1">
                      {showPartnerModal ? 'Hide Partners' : 'Show Partners'}
                    </span>
                  </PrlButton>
                  <PrlButton
                    className="min-w-[100px] mt-5 ml-2 border border-primary-3 text-white bg-[#5093f1] hover:text-white hover:bg-[#3572c8]"
                    onClick={handleShowRotations} // Apply accessibility utility
                  >
                    <span className="text-[10px] px-1">
                      {showRotations ? 'Hide Rotations' : 'Show Rotations'}
                    </span>
                  </PrlButton> */}
                </Col>
              )}
          </Row>
        </form>
      </div>
      {isValueSelected && (
        <div className="flex gap-2">
          {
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
                  <span className="text-[10px] font-semibold">
                    Partnered Services
                  </span>
                  <button
                    className="text-white hover:text-gray-300 transition-colors duration-200"
                    onClick={() => setShowPartnerModal(!showPartnerModal)}
                  >
                    <img src={icCloseCircle} alt="Close" className="w-5 h-5" />
                  </button>
                </div>
              }
              open={showPartnerModal}
              onOk={handleOkPartnerModal}
              width={'40%'}
              style={{ top: 30 }}
              onCancel={handleCancelPartnerModal}
              maskClosable={true}
              cancelButtonProps={{ hidden: true }}
              okButtonProps={{ hidden: true }}
              mask={false}
              closable={false}
              footer={null}
              modalRender={modalRenderer}
              styles={{
                body: {
                  maxHeight: 'calc(100vh - 105px)',
                  minHeight: '220px',
                  overflowY: 'auto',
                  padding: 0,
                },
              }}
            >
              <div className="remove-column-aggrid px-4 py-2 pb-4">
                <AgGridClientSide
                  gridRef={gridRefPartneredServiceModal}
                  gridApi={gridRefPartneredServiceModal}
                  columnDefs={serviceColumnDefs}
                  gridSize={partnerServiceModalHeight}
                  fetchRowData={onGridReady}
                  rowData={routeDetails}
                  excelName="Partnered_Services"
                  moduleTemplate="Partnered_Services"
                  showEmail={false}
                  isLoading={loading || searchLoading} // Pass loading state to control the spinner
                  customPageSize={10}
                  hideExcel
                />
              </div>
            </Modal>
          }
          {
            <div
              className={`w-[445px] mt-1.5 border-t rounded-sm border-gray-200 hidden `}
            >
              <AgGridClientSide
                gridRef={gridRefPartneredService}
                gridApi={gridRefPartneredService}
                columnDefs={serviceColumnDefs}
                gridSize={size}
                fetchRowData={onGridReady}
                rowData={routeDetails}
                excelName="Partnered_Services"
                moduleTemplate="Partnered_Services"
                aggridName="Partnered Services"
                showEmail={false}
                isLoading={loading || searchLoading} // Pass loading state to control the spinner
                customPageSize={10}
                hideExcel
              />
            </div>
          }
          <div className="w-[360px] mt-1.5">
            <AgGridClientSide
              gridRef={gridRefVesselDetail}
              gridApi={gridRefVesselDetail}
              columnDefs={vesselColumnDefs}
              gridSize={size}
              fetchRowData={onGridReady}
              onRowClicked={onRowClicked}
              rowData={vesselDetails}
              excelName="Vessel_Details"
              moduleTemplate="Vessel_Details"
              aggridName="Vessel Details"
              isLoading={loading || searchLoading} // Pass loading state to control the spinner
              customPageSize={10}
              showEmail={false}
            />
          </div>
          {isValueSelected && vesselCode && vesselScheduleList?.length > 0 ? (
            <div className="w-[910px] mt-1.5 border-t rounded-sm border-gray-200">
              <AgGridClientSide
                gridRef={gridRefVesselScheduleDetail}
                gridApi={gridRefVesselScheduleDetail}
                columnDefs={vesselScheduleColumnDefs}
                gridSize={size}
                fetchRowData={onGridReady}
                onRowClicked={onScheduleClicked}
                rowData={vesselScheduleList}
                excelName="Vessel Schedules"
                moduleTemplate="Vessel_Schedules"
                aggridName="Vessel Schedules"
                showEmail={false}
                isLoading={loading || searchLoading} // Pass loading state to control the spinner
                customPageSize={10}
                showNote
              />
            </div>
          ) : (
            <div className="w-[900px] h-[calc(100vh-303px)] text-[11px] flex justify-center items-center mt-1.5 border rounded-sm border-gray-200">
              Please select vessel name to view schedule details
            </div>
          )}{' '}
        </div>
      )}{' '}
      {isValueSelected && (
        <div
          className={`w-screen bg-white ${isValueSelected && vesselCode && vesselScheduleList?.length > 0 ? 'mt-4' : ''} rounded-sm hidden`}
        >
          {content}
        </div>
      )}{' '}
      {selectedService !== '' &&
        routeDetails &&
        !routeDetails?.[0]?.data_available && (
          <div className=" bg-white p-2 w-[380px] min-h-[calc(100vh-120px)]">
            <h2 className="text-[10px] text-blue-950 font-semibold mb-2">
              Service Route Details
            </h2>
            <div className="overflow-x-auto">
              <table className="table-auto w-full text-sm border border-gray-300">
                <thead>
                  <tr className="bg-gray-200">
                    <th className="border">Field</th>
                    <th className="border">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {routeDetails &&
                    Object.entries(routeDetails)?.map(([key, value]) => (
                      <tr key={key} className="border">
                        <td className="border font-medium capitalize">
                          {key.replace(/_/g, ' ')}
                        </td>
                        <td className="border">{formatValue(value)}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      <SendMailModal
        filteredRowData={filteredRowData}
        setIsModalVisible={setIsModalVisible}
        isModalVisible={isModalVisible}
        gridApis={gridApis}
        fileNames={fileNames}
      />
      {isValueSelected && selectedRowData && (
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
                Vessel Schedule Details
              </span>
              <button
                className="text-white hover:text-gray-300 transition-colors duration-200"
                onClick={() => setIsPopupVisible(!isPopupVisible)}
              >
                <img src={icCloseCircle} alt="Close" className="w-5 h-5" />
              </button>
            </div>
          }
          open={isPopupVisible}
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
            setPortCode={setPortCode}
          />

          {portCode && portInformation && (
            <PortDetail portInformation={portInformation} />
          )}
        </Modal>
      )}
    </div>
  );
};

export default HomeDataByService;
