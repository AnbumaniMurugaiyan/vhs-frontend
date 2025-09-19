import CommonScheduleTable from '@/pages/schedule/CommonScheduleTable';
import Filter from '@/pages/schedule/Filter';
import { Tabs } from 'antd/lib';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './custom-tab.scss';
import HomeData from './search-by-point-to-point/HomeData';
import HomeDataByPort from './search-by-port/HomeDataByPort';
import HomeDataByService from './search-by-service/HomeDataByService';
import SearchInformation from './search-information/SearchInformation';
import PortTariff from './port-tariff/PortTariff';

interface CommonScheduleSearchProps {
  HomeDataComponent: React.FC<any>;
  tabName: string;
  gridRef?: any;
  moduleTemplate?: any;
  excelName?: any;
}

const CommonScheduleSearch: React.FC<CommonScheduleSearchProps> = ({
  HomeDataComponent,
  tabName,
  gridRef,
  moduleTemplate,
  excelName = null,
}) => {
  const [originalScheduleList, setOriginalScheduleList] = useState([]);
  const [selectedScheduleList, setSelectedScheduleList] =
    useState(originalScheduleList);

  const [loading, setLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [isApiCalled, setIsApiCalled] = useState(false);

  return (
    <>
      <HomeDataComponent
        loading={loading}
        setLoading={setLoading}
        searchLoading={searchLoading}
        setSearchLoading={setSearchLoading}
        setOriginalScheduleList={setOriginalScheduleList}
        setIsApiCalled={setIsApiCalled}
        tabName={tabName}
      />
      <div className="w-screen flex">
        <Filter
          originalScheduleList={originalScheduleList}
          setSelectedScheduleList={setSelectedScheduleList}
        />
        <CommonScheduleTable
          selectedScheduleList={selectedScheduleList}
          isApiCalled={isApiCalled}
          loading={loading}
          searchLoading={searchLoading}
          tabName={tabName}
          gridRef={gridRef}
          moduleTemplate={moduleTemplate}
          originalScheduleList={originalScheduleList}
          setSelectedScheduleList={setSelectedScheduleList}
          excelName={excelName}
        />
      </div>
    </>
  );
};

const ScheduleSearchForm: React.FC = () => {
  const gridRefPTP = useRef(null);
  const gridRefVessel = useRef(null);
  const gridRefPort = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Extract tab from query parameters, defaulting to "1"
  const tabFromQuery = new URLSearchParams(location.search).get('tab') || '1';

  const [activeTab, setActiveTab] = useState(tabFromQuery);

  useEffect(() => {
    setActiveTab(tabFromQuery); // Sync state with URL
  }, [tabFromQuery]);

  const handleTabChange = (key: string) => {
    setActiveTab(key);
    navigate(`?tab=${key}`); // Update the URL with the selected tab
  };

  const tabItems = [
    {
      label: 'Point To Point',
      key: '1',
      children: (
        <CommonScheduleSearch
          gridRef={gridRefPTP}
          HomeDataComponent={HomeData}
          moduleTemplate="ptp schedule"
          tabName="ptp"
        />
      ),
    },
    {
      label: 'Search By Vessel',
      key: '2',
      children: (
        <CommonScheduleSearch
          gridRef={gridRefVessel}
          HomeDataComponent={HomeDataByPort}
          moduleTemplate="vessel schedule"
          tabName="vessel"
          excelName="Vessel Schedules"
        />
      ),
    },
    {
      label: 'Search By Port',
      key: '3',
      children: (
        <CommonScheduleSearch
          gridRef={gridRefPort}
          HomeDataComponent={HomeDataByPort}
          moduleTemplate="port schedule"
          tabName="port"
          excelName="Port Schedules"
        />
      ),
    },
    {
      label: (
        <div className="flex">
          Search By Service{' '}
          <button className="text-[7px] ml-1">
            <span className="text-semibold text-green-500">BETA</span>
          </button>{' '}
        </div>
      ),
      key: '4',
      children: <HomeDataByService />,
    },
    {
      label: <div className="flex">Port Info </div>,
      key: '5',
      children: <SearchInformation />,
    },
    {
      label: (
        <div className="flex">
          Port Tariff{' '}
          <button className="text-[7px] ml-1">
            <span className="text-semibold text-green-500">BETA</span>
          </button>{' '}
        </div>
      ),
      key: '6',
      children: <PortTariff />,
    },
  ];

  return (
    <div className="mt-[32px] bg-white w-screen">
      <Tabs
        className="custom-tabs"
        activeKey={activeTab}
        onChange={handleTabChange}
        items={tabItems}
      />
    </div>
  );
};

export default ScheduleSearchForm;
