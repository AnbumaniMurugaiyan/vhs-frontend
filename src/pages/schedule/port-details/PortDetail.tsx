import '@/assets/styles/table.scss';
import { capitalizeFirstLetter } from '@/constants/common.const';
import { uniqueId } from 'lodash';
import MapWithOrigin from '../MapComponent';
import { Modal } from 'antd';
import { createRef, useState } from 'react';
import { accessibleHover } from '@/helpers/accesibleOnClick.helper';
import { icCloseCircle } from '@/assets/images';
import Draggable from 'react-draggable';

/**
 * Parses a DMS (Degrees/Minutes/Seconds) string (e.g., "35 08.0' N")
 * and returns a decimal coordinate.
 *
 * @param {string} dmsString - e.g. "35 08.0' N", "129 03.0' E"
 * @returns {number|null} decimal degrees (e.g., 35.1333, 129.05) or null if invalid
 */

const TariffTable = () => {
  const commonData = {
    activityType: 'Sub',
    chargeType: 'Sub to Formula',
    currency: 'USD',
    location: 'Krishnapatnam',
  };

  const tariffData = [
    {
      activity: 'Port Dues',
      amount: '0.11671',
      formula: '#GT#*0.11671',
      activityCode: 'PDS',
      slab: '-',
      itemNumber: '1',
    },
    {
      activity: 'Pilotage',
      amount: '1.31618',
      formula: '#GT#*1.31618',
      activityCode: 'PTG',
      slab: 'Vessels upto 35000 GT',
      itemNumber: '2',
    },
    {
      activity: 'Pilotage',
      amount: '1.43063',
      formula: '#GT#*1.43063',
      activityCode: 'PTG',
      slab: 'Vessels with 35001 to 45000 GT',
      itemNumber: '3',
    },
    {
      activity: 'Pilotage',
      amount: '1.6023',
      formula: '#GT#*1.6023',
      activityCode: 'PTG',
      slab: 'Vessels above 45000 GT',
      itemNumber: '4',
    },
    {
      activity: 'Berth Hire',
      amount: '0.0052',
      formula: '#GT#*#HOUR#*0.0052',
      activityCode: 'BHD',
      slab: '-',
      itemNumber: '5',
    },
    {
      activity: 'Anchorage',
      amount: '0.0012',
      formula: '#GT#*#HOUR#*0.0012',
      activityCode: 'ACG',
      slab: '-',
      itemNumber: '6',
    },
    {
      activity: 'Tug/Boat Hire',
      amount: '4500',
      formula: '#3 HOUR#*4500',
      activityCode: 'TBH',
      slab: '-',
      itemNumber: '7',
    },
    {
      activity: 'Tug/Boat Hire',
      amount: '2000',
      formula: '#PER SUPPLY#*2000',
      activityCode: 'TBH',
      slab: '-',
      itemNumber: '8',
    },
    {
      activity: 'Tug/Boat Hire',
      amount: '250',
      formula: '#HOUR#*250',
      activityCode: 'TBH',
      slab: '-',
      itemNumber: '9',
    },
  ];

  return (
    <div className="overflow-x-auto px-5 py-4 pt-1">
      {/* Common Data Section */}
      <div className="mb-2 bg-gray-50 rounded-lg text-[8px]">
        <div className="flex items-center space-x-2">
          <div>
            <span className="font-semibold">Currency:</span>
            <span className="ml-1">{commonData.currency}</span>
          </div>
          <div>
            <span className="font-semibold">Location:</span>
            <span className="ml-1">{commonData.location}</span>
          </div>
        </div>
      </div>

      {/* Table */}
      <table className="table-fixed w-auto border-collapse border border-gray-300 text-[8px] leading-tight">
        <thead className="bg-gray-200">
          <tr>
            <th className="w-8 border px-1 text-left font-semibold">S.No</th>
            <th className="w-20 border px-1 text-left font-semibold">
              Activity
            </th>
            <th className="w-12 border px-1 text-left font-semibold">Amount</th>
            <th className="w-32 border px-1 text-left font-semibold">
              Formula
            </th>
            <th className="w-12 border px-1 text-left font-semibold">Code</th>
            <th className="w-24 border px-1 text-left font-semibold">Slab</th>
          </tr>
        </thead>
        <tbody>
          {tariffData.map((row, i) => (
            <tr
              key={uniqueId()}
              className={`${i % 2 === 0 ? 'bg-gray-100' : 'bg-white'}`}
            >
              <td className="border px-1">{row.itemNumber}</td>
              <td className="border px-1 truncate">{row.activity}</td>
              <td className="border px-1">{row.amount}</td>
              <td className="border px-1 truncate">{row.formula}</td>
              <td className="border px-1">{row.activityCode}</td>
              <td className="border px-1 truncate">{row.slab}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const PortDetail = ({ portInformation, portInfo = null }) => {
  const [isTariffModalVisible, setIsTariffModalVisible] = useState(false);
  const [disabled, setDisabled] = useState(true);
  const { port_name, decimal_Latitude, decimal_Longitude } = portInformation;

  const handleShowTariff = () => {
    setIsTariffModalVisible(true);
  };

  const handleTariffModalClose = () => {
    setIsTariffModalVisible(false);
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
    <div
      id="port-information"
      className={`flex flex-col ${portInfo ? 'w-[65%]' : ''} mt-1 items-center bg-gray-100`}
    >
      <div className={`bg-white w-full ${portInfo ? '' : 'px-8'}`}>
        <div className="flex justify-left items-center mb-1">
          <h1 className="text-[10px] m-0 p-0 text-left font-bold text-gray-800">
            <span>Port Information: </span>{' '}
            <span className="font-normal text-[9px]">
              <span className="text-gray-700 font-bold text-[9px] text-center">
                {port_name}
              </span>
            </span>
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {decimal_Latitude && decimal_Longitude ? (
            <div className="overflow-x-auto">
              <table className="table-auto border-collapse border border-gray-300 w-full text-left">
                <thead className="bg-gray-200">
                  {!portInfo && (
                    <tr>
                      <th className="border px-4">Attribute</th>
                      <th className="border px-4">Value</th>
                    </tr>
                  )}
                </thead>
                <tbody className="bg-gray-100 [&>*:nth-child(even)]:bg-white">
                  {Object.entries(portInformation).map(([key, value]: any) => {
                    const label = capitalizeFirstLetter(key.replace(/_/g, ' '));
                    const displayValue = value || 'N/A';
                    const isPortName = key === 'port_name';

                    return (
                      <tr key={uniqueId()}>
                        <td className="border px-4 font-semibold">{label}</td>
                        <td className="border px-4 relative flex items-center">
                          <span>{displayValue}</span>
                          {isPortName && (
                            <button
                              onClick={handleShowTariff}
                              className="ml-2 absolute right-1 px-2 py-0.5 bg-linkBlue text-white rounded hover:bg-blue-600 transition"
                            >
                              Show Tariff
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="font-bold text-[9px] mb-4 text-center ">
              Port information not available{' '}
            </div>
          )}
          {decimal_Latitude && decimal_Longitude && port_name ? (
            <div>
              <MapWithOrigin
                latitude={decimal_Latitude}
                longitude={decimal_Longitude}
                portInformation={portInformation}
                portInfo={portInfo}
              />
            </div>
          ) : (
            <div className="font-bold text-[12px] mb-4 text-center "></div>
          )}

          <div className="w-full" />
        </div>
      </div>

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
              Port Tariff Details
            </span>
            <button
              className="text-white hover:text-gray-300 transition-colors duration-200"
              onClick={() => setIsTariffModalVisible(!isTariffModalVisible)}
            >
              <img src={icCloseCircle} alt="Close" className="w-5 h-5" />
            </button>
          </div>
        }
        open={isTariffModalVisible}
        width={'40%'}
        style={{ top: 30 }}
        onCancel={handleTariffModalClose}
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
        <TariffTable />
      </Modal>
    </div>
  );
};

export default PortDetail;
