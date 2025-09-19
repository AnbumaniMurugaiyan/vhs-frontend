import {
  icArrowChevronDown,
  icArrowChevronUp,
  icMail,
  icTooltip,
  LeftArrow,
} from '@/assets/images';
import ExcelAgGrid from '@/assets/images/icon/ag-grid/excel.svg';
import '@/assets/styles/table.scss';
import SendMailModal from '@/components/ag-grid/grid/SendMailModal';
import { capitalizeFirstLetter, uniqueId } from '@/constants/common.const';
import { accessibleOnClick } from '@/helpers/accesibleOnClick.helper';
import { Tooltip } from 'antd';
import { useState } from 'react';
import * as XLSX from 'xlsx';
import './schedule.scss';

const ScheduleDiv = ({
  setSelectedScheduleList = null,
  originalScheduleList = null,
  selectedRowData,
  showInBetween = false,
  setPortCode = null,
  onPreviousClick = null,
  onNextClick = null,
  hasPrevious = false,
  hasNext = false,
  currentIndex = 0,
  totalRecords = 0,
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const {
    Vessel_Name,
    Voyage,
    Bound,
    Operator_Code,
    Service,
    From_Port,
    From_Port_Code,
    From_Port_Terminal,
    From_Port_Arrival_Date,
    From_Port_Departure_Date,
    To_Port,
    To_Port_Code,
    To_Port_Terminal,
    To_Port_Arrival_Date,
    Intermediate_Ports,
  } = selectedRowData;

  const reArrangeData = (ports) =>
    ports?.map((item) => ({
      Operator_Code,
      Service,
      'Vessel / Voyage / Bound': `${Vessel_Name} / ${Voyage}/ ${item?.Bound}`,
      'Port of Discharge/Load': `${item?.Port} (${item?.To_Port_Code})`,
      Terminal: item?.To_Port_Terminal,
      'Arrival Date': item?.Arrival_Date,
      'Sailing Date': item?.Departure_Date,
    })) || []; // Ensure it returns an empty array if ports is null or undefined

  let newData = [];

  const baseData = {
    Operator_Code,
    Service,
    'Vessel / Voyage / Bound': `${Vessel_Name} / ${Voyage} / ${Bound}`,
  };

  const fromPortData = {
    ...baseData,
    Service: Service,
    'Port of Discharge/Load': `${From_Port} (${From_Port_Code})`,
    Terminal: From_Port_Terminal,
    'Arrival Date': From_Port_Arrival_Date,
    'Sailing Date': From_Port_Departure_Date,
  };

  const toPortData = {
    ...baseData,
    Operator_Code,
    Service,
    'Port of Discharge/Load': `${To_Port} (${To_Port_Code})`,
    Terminal: To_Port_Terminal,
    'Arrival Date': To_Port_Arrival_Date,
    'Sailing Date': null,
  };

  if (Array.isArray(Intermediate_Ports)) {
    newData = [fromPortData, ...reArrangeData(Intermediate_Ports), toPortData];
  } else {
    newData = [fromPortData, toPortData];
  }

  const [showAllData, setShowAllData] = useState(false);

  const downloadExcel = () => {
    const rowData = newData;
    const worksheet = XLSX.utils.json_to_sheet(rowData);
    const workbook = XLSX.utils.book_new();
    const fileName = `${capitalizeFirstLetter(From_Port)}-${capitalizeFirstLetter(To_Port)}`;
    XLSX.utils.book_append_sheet(workbook, worksheet, fileName);
    XLSX.writeFile(workbook, `SSS-${fileName}.xlsx`);
  };

  // Open Modal
  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleScroll = () => {};

  return (
    <div className="relative w-full">
      {/* Table Section */}
      <div className="w-[99%]">
        <span className="flex flex-wrap">
          <span className="text-[10px] pl-10">
            <span className="font-bold">Schedule No:</span>{' '}
            <span className="text-[9px]">{currentIndex + 1} of {totalRecords}</span>
          </span>
          <span className="text-[10px] pl-10">
            <span className="font-bold">Vessel:</span>{' '}
            <span className="text-[9px]">{Vessel_Name}</span>
          </span>
          <span className="text-[10px] pl-10">
            <span className="font-bold">Voyage:</span>{' '}
            <span className="text-[9px]">{Voyage}</span>
          </span>
          <span className="text-[10px] pl-10">
            <span className="font-bold">Carrier:</span>{' '}
            <span className="text-[9px]">{Operator_Code}</span>
          </span>
          <span className="text-[10px] pl-10">
            <span className="font-bold">Service:</span>{' '}
            <span className="text-[9px]">{Service}</span>
          </span>
          <span className="text-[10px] pl-10">
            <span className="font-bold">Bound:</span>{' '}
            <span className="text-[9px]">{Bound}</span>
          </span>
        </span>
        <Tooltip placement="top" title="Send to Mail">
          <div className="rounded-md border-0  w-10 mt-0.5 flex justify-center items-center float-end right-3 leading-6">
            <img
              {...accessibleOnClick(showModal)}
              src={icMail}
              className="w-3 h-3 cursor-pointer"
              alt="Send Mail"
            />
          </div>
        </Tooltip>
        <Tooltip placement="top" title="Export to excel">
          <div
            {...accessibleOnClick(downloadExcel)}
            className="rounded-md flex justify-center items-center cursor-pointer  border-0 bg-white float-end right-3 leading-6"
          >
            <img className="w-4 h-4" src={ExcelAgGrid} alt="Excel" />
          </div>
        </Tooltip>
      </div>
      <div className="flex items-start mx-3 mt-4">
        {/* Left Arrow */}
        <Tooltip placement="top" title={hasPrevious ? "View Previous Schedule" : "No Previous Schedule"}>
          <button
            className={`pl-2 pt-4 rounded-full focus:outline-none ${!hasPrevious ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            onClick={onPreviousClick}
            disabled={!hasPrevious}
          >
            <img src={LeftArrow} alt="Previous Schedule" className="w-7 h-7" />
          </button>
        </Tooltip>

        {/* Table wrapper with horizontal scroll if necessary */}
        <div className="flex-1 overflow-x-auto">
        <table className="w-[95%] text-center min-h-[70px] text-sm mx-auto">
          <thead className="bg-[#3B9FF3] text-white">
            <tr>
              <th>Port of Discharge/Load</th>
              <th>Terminal</th>
              <th>Estimated Time of Arrival</th>
              <th>Estimated Time of Departure</th>
            </tr>
          </thead>
          <tbody className="bg-gray-100 [&>*:nth-child(even)]:bg-white">
            <tr>
              <td>
                <Tooltip title="Click to view port details">
                  <span
                    className="cursor-pointer relative"
                    {...accessibleOnClick(() => {
                      setPortCode(From_Port_Code);
                      handleScroll();
                    })}
                  >
                    <span className="font-bold">{From_Port}</span> (
                    {From_Port_Code}){' '}
                    <img
                      src={icTooltip}
                      className="w-3 absolute -right-3 -bottom-0.5 h-3 pl-0.5"
                      alt="tooltip"
                    />
                  </span>
                </Tooltip>
              </td>
              <td>{From_Port_Terminal}</td>
              <td>{From_Port_Arrival_Date}</td>
              <td className="relative">
                {From_Port_Departure_Date}
                {/* Collapse Section */}
                {showInBetween &&
                  !Intermediate_Ports?.includes('No Intermediate') && (
                    <div className="absolute -right-3 -bottom-3">
                      <Tooltip
                        placement="top"
                        title={showAllData ? 'Collapse' : 'Expand'}
                      >
                        <button
                          className="flex border-[1px] border-gray-700 items-center justify-center cursor-pointer bg-white shadow-md rounded-full w-[25px] h-[25px]"
                          onClick={() => setShowAllData(!showAllData)}
                        >
                          <img
                            className="w-[150px] h-[20px]"
                            src={
                              showAllData
                                ? icArrowChevronUp
                                : icArrowChevronDown
                            }
                            alt={
                              showAllData
                                ? 'Collapse section'
                                : 'Expand section'
                            }
                          />
                        </button>
                      </Tooltip>
                      <div className="w-[2px] bg-gray-300"></div>
                    </div>
                  )}
              </td>
            </tr>

            {showAllData &&
              showInBetween &&
              Intermediate_Ports?.map((item) => (
                <tr key={uniqueId()}>
                  <td>
                    <Tooltip title="Click to view port details">
                      <span
                        className="cursor-pointer relative"
                        {...accessibleOnClick(() => {
                          setPortCode(item?.To_Port_Code);
                          handleScroll();
                        })}
                      >
                        <span className="font-bold">{item?.Port}</span> (
                        {item?.To_Port_Code}){' '}
                        <img
                          src={icTooltip}
                          className="w-3 absolute -right-3 -bottom-0.5 h-3 pl-0.5"
                          alt="tooltip"
                        />
                      </span>
                    </Tooltip>
                  </td>
                  <td>{item?.To_Port_Terminal}</td>
                  <td>{item?.Arrival_Date}</td>
                  <td>{item?.Departure_Date}</td>
                </tr>
              ))}

            <tr>
              <td>
                <Tooltip title="Click to view port details">
                  <span
                    className="cursor-pointer relative"
                    {...accessibleOnClick(() => {
                      setPortCode(To_Port_Code);
                      handleScroll();
                    })}
                  >
                    <span className="font-bold">{To_Port}</span> ({To_Port_Code}
                    ){' '}
                    <img
                      src={icTooltip}
                      className="w-3 absolute -right-3 -bottom-0.5 h-3 pl-0.5"
                      alt="tooltip"
                    />
                  </span>
                </Tooltip>
              </td>
              <td>{To_Port_Terminal}</td>
              <td>{To_Port_Arrival_Date}</td>
              <td></td>
            </tr>
          </tbody>
        </table>
        </div>

        {/* Right Arrow */}
        <Tooltip placement="top" title={hasNext ? "View Next Schedule" : "No Next Schedule"}>
          <button
            className={`pr-2 pt-4 rounded-full focus:outline-none ${!hasNext ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            onClick={onNextClick}
            disabled={!hasNext}
          >
            <img src={LeftArrow} alt="Next Schedule" className="w-7 h-7 rotate-180" />
          </button>
        </Tooltip>
      </div>

      {showAllData && showInBetween && Intermediate_Ports?.length > 0 && (
        <div className="h-3"></div>
      )}
      <SendMailModal
        setSelectedScheduleList={setSelectedScheduleList}
        originalScheduleList={originalScheduleList}
        setIsModalVisible={setIsModalVisible}
        isModalVisible={isModalVisible}
        rowData={newData}
        moduleName="Schedule_Detail"
      />
    </div>
  );
};

export default ScheduleDiv;
