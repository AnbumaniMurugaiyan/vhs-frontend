import { icArrowWeb } from '@/assets/images';
import AntButton from '@/components/AntButton';
import { TOOLTIP_COLOR } from '@/constants/common.const';
import { accessibleOnClick } from '@/helpers/accesibleOnClick.helper';
import { SearchOutlined } from '@ant-design/icons';
import { Button, Collapse, Input, Layout, Slider, Tooltip, Spin } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useMediaQuery } from 'react-responsive';
import { CarrierCheckboxGroup } from '../Common';

const { Panel } = Collapse;
const { Sider } = Layout;

const Filter = ({ originalScheduleList, setSelectedScheduleList }) => {
  const [collapsed, setCollapsed] = useState(true);
  const [selectedCarriers, setSelectedCarriers] = useState([]);
  const [allCarriers, setAllCarriers] = useState([]);
  const [filteredCarriers, setFilteredCarriers] = useState([]);
  const [transitTimeRange, setTransitTimeRange] = useState({ min: 0, max: 60 });
  const [isFiltering, setIsFiltering] = useState(false);
  const { handleSubmit, control, setValue, watch, reset } = useForm({
    defaultValues: {
      carriers: [],
      transitTime: [0, 60],
      searchQuery: '',
      carrierSearchQuery: '',
    },
  });

  // Calculate min and max transit days from originalScheduleList
  useEffect(() => {
    if (originalScheduleList?.length > 0) {
      const transitDays = originalScheduleList.map(
        (item) => item.Total_Transit_Days,
      );
      const min = Math.floor(Math.min(...transitDays));
      const max = Math.ceil(Math.max(...transitDays));
      setTransitTimeRange({ min, max });

      // Update form default values with new range
      setValue('transitTime', [min, max]);
    }
  }, [originalScheduleList, setValue]);

  const handleReset = () => {
    setIsFiltering(true);
    // Reset the filter form with default values including all carriers checked
    reset({
      carriers: allCarriers, // Ensure all carriers are checked
      transitTime: [transitTimeRange.min, transitTimeRange.max], // Reset transit time to dynamic range
      searchQuery: '', // Clear any search query
      carrierSearchQuery: '', // Clear the carrier search input field
    });

    // Clear the filtered carriers and reset to default
    setFilteredCarriers(allCarriers);

    // Set all carriers as selected in the state
    setSelectedCarriers(allCarriers);
    setSelectedScheduleList(originalScheduleList);
    // Add a small delay to show loading state
    setTimeout(() => {
      setIsFiltering(false);
    }, 300);
  };

  // Extract unique carriers from the original data
  useEffect(() => {
    const extractedCarriers = Array.from(
      new Set(originalScheduleList?.map((item) => item.Operator_Code)),
    );
    setAllCarriers(extractedCarriers);
    setFilteredCarriers(extractedCarriers);
    setSelectedCarriers(extractedCarriers); // Preselect carriers from original data
    setValue('carriers', extractedCarriers); // Set pre-selected values in form
  }, [originalScheduleList, setValue]);

  const handleCarrierSearch = (event) => {
    const query = event.target.value.toLowerCase();
    const filtered = allCarriers.filter((carrier) =>
      carrier.toLowerCase().includes(query),
    );
    setFilteredCarriers(filtered);
  };

  const isMobile = useMediaQuery({ query: '(max-width: 768px)' });

  const isExcludedField = (field) =>
    field === 'key' ||
    field === 'From_Port_Arrival_Date' ||
    field === 'To_Port_Departure_Date' ||
    field === 'fullDetails' ||
    field === 'Port Rotation';

  const includesQuery = (value, query) =>
    typeof value === 'string' && value.toLowerCase().includes(query);

  const checkArrayForQuery = (array, query) =>
    array.some((subItem) => {
      if (typeof subItem === 'string') {
        return includesQuery(subItem, query);
      }
      if (typeof subItem === 'object') {
        return Object.values(subItem).some((subValue) =>
          includesQuery(subValue, query),
        );
      }
      return false;
    });

  const matchesQuery = (field, value, query) => {
    if (isExcludedField(field)) {
      return false;
    }

    if (typeof value === 'string') {
      return includesQuery(value, query);
    }

    if (Array.isArray(value)) {
      return checkArrayForQuery(value, query);
    }

    return false;
  };

  // Handle form submission
  const onSubmit = (data) => {
    setIsFiltering(true);
    const { carriers, transitTime, searchQuery } = data;

    // Step 1: Filter by Carriers
    const filteredByCarriers = originalScheduleList.filter((item) =>
      carriers.includes(item.Operator_Code),
    );

    if (carriers?.length > 0) {
      // Step 2: Filter by Transit Time Range
      const filteredByTransitTime = filteredByCarriers.filter(
        (item) =>
          item.Total_Transit_Days >= transitTime[0] &&
          item.Total_Transit_Days <= transitTime[1],
      );

      // Step 3: Common Search (search in all fields)
      const filteredBySearchQuery = filteredByTransitTime.filter((item) => {
        const query = searchQuery.toLowerCase();

        // Check if any field value (excluding excluded fields) contains the search query
        return Object.entries(item).some(([field, value]) =>
          matchesQuery(field, value, query),
        );
      });

      setSelectedScheduleList(filteredBySearchQuery);
    } else {
      setSelectedScheduleList(filteredByCarriers);
    }

    // Add a small delay to show loading state
    setTimeout(() => {
      setIsFiltering(false);
    }, 500);

    // Handle mobile view
    if (isMobile) {
      setCollapsed(true);
    }
  };

  const filters = useMemo(() => watch(), [watch]);

  useEffect(() => {
    const filterSchedules = () => {
      const { carriers, transitTime } = filters;

      const filteredByCarriers = carriers?.length
        ? originalScheduleList.filter((item) =>
            carriers?.includes(item.Operator_Code),
          )
        : originalScheduleList;

      const filteredByTransitTime = filteredByCarriers?.filter(
        (item) =>
          item.Total_Transit_Days >= transitTime[0] &&
          item.Total_Transit_Days <= transitTime[1],
      );

      setSelectedScheduleList(filteredByTransitTime);

      if (isMobile) {
        setCollapsed(true);
      }
    };

    filterSchedules();
  }, [isMobile, originalScheduleList, filters, setSelectedScheduleList]);

  useEffect(() => {
    setSelectedScheduleList(originalScheduleList);
  }, [originalScheduleList, setSelectedScheduleList]);

  const handleCarrierChange = (e, carrier) => {
    const newValues = e?.target?.checked
      ? [...selectedCarriers, carrier]
      : selectedCarriers?.filter((c) => c !== carrier);
    setSelectedCarriers(newValues);
    setValue('carriers', newValues, {
      shouldValidate: true,
    });
  };

  const renderFilterContent = () => (
    <Spin spinning={isFiltering} tip="Applying filters...">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="h-full flex flex-col text-sm overflow-hidden"
      >
        <h2 className="text-xs pt-0.5 h-[20px] border bg-gray-100 lg:block font-medium text-[#002E5B] text-center">
          Advanced Schedule Filters
        </h2>

        {/* Search and Reset Buttons */}
        <div className="flex justify-around p-2">
          <AntButton
            type="primary"
            size="small"
            htmlType="submit"
            className="w-[100px] text-xs leading-6"
            loading={isFiltering}
          >
            <SearchOutlined />
            Search
          </AntButton>
          <AntButton
            type="default"
            size="small"
            className="w-[100px] text-xs leading-6 bg-white border border-blue-300 text-blue-300"
            onClick={handleReset}
            loading={isFiltering}
          >
            Reset
          </AntButton>
        </div>

        {/* Filter Sections */}
        <Collapse
          defaultActiveKey={['1', '2', '3', '4']}
          className="flex-1 overflow-y-auto custom-scrollbar"
        >
          <Panel header="Carriers" key="1" className="overflow-y-auto">
            {allCarriers?.length > 0 ? (
              <div className="max-h-[200px] overflow-y-auto custom-scrollbar">
                <div className="flex justify-between items-center mb-2">
                  <div className="text-xs font-medium">Select Carriers</div>
                  <div>
                    <Button
                      size="small"
                      className="w-[60px]  mr-2 text-[10px] text-center leading-6 bg-white border border-blue-300 text-blue-300"
                      onClick={() => {
                        const allSelected =
                          allCarriers.length === selectedCarriers.length;
                        if (allSelected) {
                          setSelectedCarriers([]);
                          setValue('carriers', []);
                        } else {
                          setSelectedCarriers(allCarriers);
                          setValue('carriers', allCarriers);
                        }
                      }}
                    >
                      {allCarriers.length === selectedCarriers.length ? (
                        <div className="text-[8px] inline-block w-full">
                          Deselect All
                        </div>
                      ) : (
                        <div className="text-[8px] inline-block w-full">
                          Select All
                        </div>
                      )}
                    </Button>
                  </div>
                </div>
                {/* Search Input for Carriers */}
                <div className="mr-2">
                  <Controller
                    name="carrierSearchQuery"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                      <Input
                        {...field}
                        placeholder={'Search Carriers'}
                        size="small"
                        className="mb-1"
                        allowClear
                        onChange={(e) => {
                          field.onChange(e);
                          handleCarrierSearch(e);
                        }}
                      />
                    )}
                  />
                </div>
                <CarrierCheckboxGroup
                  control={control}
                  filteredCarriers={filteredCarriers}
                  selectedCarriers={selectedCarriers}
                  handleCarrierChange={handleCarrierChange}
                  gridCols
                />
              </div>
            ) : (
              <div className="text-center text-[10px]">No Carriers found</div>
            )}
          </Panel>

          <Panel header="Transit Time" key="2">
            <Controller
              name="transitTime"
              control={control}
              render={({ field }) => (
                <Slider
                  {...field}
                  range
                  min={transitTimeRange.min}
                  max={transitTimeRange.max}
                  marks={{
                    [transitTimeRange.min]: `${transitTimeRange.min}d`,
                    [Math.round(
                      (transitTimeRange.min + transitTimeRange.max) / 3,
                    )]:
                      `${Math.round((transitTimeRange.min + transitTimeRange.max) / 3)}d`,
                    [Math.round(
                      ((transitTimeRange.min + transitTimeRange.max) * 2) / 3,
                    )]:
                      `${Math.round(((transitTimeRange.min + transitTimeRange.max) * 2) / 3)}d`,
                    [transitTimeRange.max]: `${transitTimeRange.max}d`,
                  }}
                  tooltip={{
                    formatter: (value) => `${value} days`,
                  }}
                />
              )}
            />
          </Panel>

          <Panel header="Search" key="4">
            <Controller
              name="searchQuery"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  size="small"
                  placeholder="Search by any"
                  allowClear
                />
              )}
            />
          </Panel>
        </Collapse>
      </form>
    </Spin>
  );

  const arrowButton = (canShow) => {
    return canShow ? (
      <img src={icArrowWeb} alt="left" className="rotate-180" />
    ) : (
      <img src={icArrowWeb} alt="left" />
    );
  };

  return (
    <>
      {/* Sidebar for large screens */}
      <div className="border-b lg:block h-[calc(100vh-295px)] bg-white border-gray-300">
        <Sider
          theme="light"
          width={!collapsed ? 280 : 20}
          collapsedWidth={20}
          collapsed={collapsed}
          onCollapse={() => setCollapsed(!collapsed)}
          className="h-[calc(100vh-114px)] border-b border-gray-300"
        >
          <Tooltip
            color={TOOLTIP_COLOR}
            title={collapsed ? 'Expand Filter' : 'Collapse Filter'}
          >
            <Button
              size="small"
              className="absolute right-[-13px] top-[10vh] z-10 bg-white"
              shape="circle"
              icon={arrowButton(collapsed)}
              onClick={() => setCollapsed(!collapsed)}
            />
          </Tooltip>
          {!collapsed && renderFilterContent()}
          {collapsed && (
            <div
              {...accessibleOnClick(() => setCollapsed(!collapsed))}
              className="-rotate-90 cursor-pointer text-center h-[79vh] gap-2 w-[20px] text-sm flex justify-center items-center"
            >
              <div className="ml-[60px]">Advanced</div>
              <div>Search</div>
            </div>
          )}
        </Sider>
      </div>
    </>
  );
};

// Add custom scrollbar styles
const style = document.createElement('style');
style.textContent = `
  .custom-scrollbar::-webkit-scrollbar {
    width: 3px;
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 3px;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 3px;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: #555;
  }
`;
document.head.appendChild(style);

export default Filter;
