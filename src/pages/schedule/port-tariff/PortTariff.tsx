import { PrlSelect } from '@/components/form-fields';
import {
  MAPBOX_TOKEN,
  mapStyleOptionsForTariff,
  portTariffData,
  uniqueId,
} from '@/constants/common.const';
import {
  accessibleOnClick,
  accessibleHover,
} from '@/helpers/accesibleOnClick.helper';
import { Tooltip, Modal } from 'antd';
import mapboxgl from 'mapbox-gl';
import '../map.scss';
import { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import FullscreenAgGrid from '@/assets/images/icon/ag-grid/fullScreen.svg';
import { icCloseCircle } from '@/assets/images';
import Draggable from 'react-draggable';

mapboxgl.accessToken = MAPBOX_TOKEN;

// Sample data of 40 major sea ports around the world
const sampleLocations = [
  { name: 'Jawaharlal Nehru Port', lat: 18.949, lng: 72.9525 }, // India
  { name: 'Singapore', lat: 1.2644, lng: 103.822 }, // Singapore
  { name: 'Shanghai', lat: 31.2304, lng: 121.4737 }, // China
  { name: 'Rotterdam', lat: 51.9225, lng: 4.47917 }, // Netherlands
  { name: 'Los Angeles', lat: 33.7288, lng: -118.262 }, // USA
  { name: 'Dubai', lat: 25.2048, lng: 55.2708 }, // UAE
  { name: 'Busan', lat: 35.1796, lng: 129.0756 }, // South Korea
  { name: 'Hong Kong', lat: 22.3193, lng: 114.1694 }, // China
  { name: 'Antwerp', lat: 51.2195, lng: 4.4025 }, // Belgium
  { name: 'Hamburg', lat: 53.5511, lng: 9.9937 }, // Germany
  { name: 'Long Beach', lat: 33.7701, lng: -118.1937 }, // USA
  { name: 'Tanjung Priok', lat: -6.0833, lng: 106.8833 }, // Indonesia
  { name: 'Jebel Ali', lat: 25.0095, lng: 55.0697 }, // UAE
  { name: 'New York', lat: 40.7128, lng: -74.006 }, // USA
  { name: 'Kaohsiung', lat: 22.6273, lng: 120.3014 }, // Taiwan
  { name: 'Qingdao', lat: 36.0671, lng: 120.3826 }, // China
  { name: 'Port Klang', lat: 3.0, lng: 101.4 }, // Malaysia
  { name: 'Tianjin', lat: 39.3434, lng: 117.3616 }, // China
  { name: 'Ningbo-Zhoushan', lat: 29.8683, lng: 121.544 }, // China
  { name: 'Guangzhou', lat: 23.1291, lng: 113.2644 }, // China
  { name: 'Felixstowe', lat: 51.9617, lng: 1.3512 }, // UK
  { name: 'Colombo', lat: 6.9271, lng: 79.8612 }, // Sri Lanka
  { name: 'Santos', lat: -23.9608, lng: -46.3339 }, // Brazil
  { name: 'Salalah', lat: 16.9999, lng: 54.0 }, // Oman
  { name: 'Piraeus', lat: 37.9485, lng: 23.6425 }, // Greece
  { name: 'Mundra', lat: 22.8397, lng: 69.7205 }, // India
  { name: 'Nhava Sheva', lat: 18.949, lng: 72.9525 }, // India
  { name: 'Chennai', lat: 13.0827, lng: 80.2707 }, // India
  { name: 'Visakhapatnam', lat: 17.6868, lng: 83.2185 }, // India
  { name: 'Cochin', lat: 9.9312, lng: 76.2673 }, // India
  { name: 'Kandla', lat: 23.0333, lng: 70.2167 }, // India
  { name: 'Paradip', lat: 20.3163, lng: 86.6105 }, // India
  { name: 'Tuticorin', lat: 8.7833, lng: 78.1333 }, // India
  { name: 'Mangalore', lat: 12.9141, lng: 74.856 }, // India
  { name: 'Mormugao', lat: 15.4989, lng: 73.8278 }, // India
  { name: 'Kolkata', lat: 22.5726, lng: 88.3639 }, // India
  { name: 'Mumbai', lat: 18.949, lng: 72.9525 }, // India
  { name: 'Haldia', lat: 22.0257, lng: 88.0583 }, // India
  { name: 'Ennore', lat: 13.2307, lng: 80.3214 }, // India
  { name: 'Dahej', lat: 21.7136, lng: 72.6147 }, // India
  { name: 'Sydney', lat: -33.8688, lng: 151.2093 },
  { name: 'Khalifa bin Salman Port', lat: 26.1442, lng: 50.6091 },
  { name: 'Mina Salman Port', lat: 26.215, lng: 50.6136 },
  { name: 'Port of Suez', lat: 29.9661, lng: 32.5498 },
  { name: 'Pipavav', lat: 21.6917, lng: 71.7744 },
  { name: 'Kattupalli', lat: 13.27, lng: 80.345 },
  { name: 'Krishnapatnam', lat: 14.1667, lng: 80.2 },
  { name: 'New Mangalore', lat: 12.9647, lng: 74.8398 },
  { name: 'Hazira', lat: 21.1568, lng: 72.8258 },
  { name: 'Gopalpur', lat: 19.2822, lng: 84.8728 },
  { name: 'Dadri', lat: 28.5046, lng: 77.5136 },
  { name: 'Aqaba', lat: 29.5327, lng: 34.9533 },
  { name: 'Port Klang (Westport)', lat: 2.9, lng: 101.4 },
  { name: 'North Port (Northport Terminal)', lat: 3.0014, lng: 101.3777 },
  { name: 'Port of Manila', lat: 14.5833, lng: 120.9667 },
  { name: 'Doha', lat: 25.2854, lng: 51.531 },
  { name: 'Hamad Port', lat: 25.1091, lng: 51.6167 },
  { name: 'Durban', lat: -29.8579, lng: 31.0292 },
  { name: 'Port Elizabeth', lat: -33.9608, lng: 24.6012 },
  { name: 'Musaffah', lat: 24.4131, lng: 54.5126 },
  { name: 'Port Khalid', lat: 25.3346, lng: 55.373 },
  { name: 'Umm al-Quwain (Ahmed Bin Rashid Port)', lat: 25.5746, lng: 55.5553 },
  { name: 'Ras al-Khaimah', lat: 25.7742, lng: 55.943 },
  { name: 'Sharjah', lat: 25.3772, lng: 55.4038 },
  { name: 'Ajman Port', lat: 25.4052, lng: 55.5136 },
  { name: 'Medway', lat: 51.3543, lng: 0.5326 },
  { name: 'Bay Houston', lat: 29.6784, lng: -94.952 },
  { name: 'Bayport', lat: 29.6767, lng: -95.0039 },
];

// Enhanced Tariff Table Component
const TariffTable = ({ portName }) => {
  const portData = portTariffData[portName] || {
    currency: 'USD',
    validityPeriod: 'N/A',
    charges: [
      {
        activity: 'Port Dues',
        amount: '0.00',
        formula: 'N/A',
        activityCode: 'PDS',
        slab: 'Data not available',
        itemNumber: '1',
        specialConditions: 'N/A',
        validityPeriod: 'N/A',
      },
    ],
  };

  return (
    <div className="overflow-x-auto px-5 py-4 pt-1">
      {/* Common Data Section */}
      <div className="mb-2 bg-gray-50 rounded-lg text-[8px]">
        <div className="flex items-center space-x-2">
          <div>
            <span className="font-semibold">Currency:</span>
            <span className="ml-1">{portData.currency}</span>
          </div>
          <div>
            <span className="font-semibold">Location:</span>
            <span className="ml-1">{portName}</span>
          </div>
          <div>
            <span className="font-semibold">Validity Period:</span>
            <span className="ml-1">{portData.validityPeriod}</span>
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
            <th className="w-40 border px-1 text-left font-semibold">
              Special Conditions
            </th>
          </tr>
        </thead>
        <tbody>
          {portData.charges.map((row, i) => (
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
              <td className="border px-1 truncate">{row.specialConditions}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const PortTariff = () => {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [selectedPort, setSelectedPort] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [disabled, setDisabled] = useState(true);
  const [bounds, setBounds] = useState({
    left: 0,
    top: 0,
    bottom: 0,
    right: 0,
  });

  const draggleRef = useRef(null);

  // Create options for location dropdown
  const locationOptions = sampleLocations.map((location) => ({
    label: location.name,
    value: location.name,
    lat: location.lat,
    lng: location.lng,
  }));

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

  const { control, watch, setValue } = useForm({
    defaultValues: {
      map: mapStyleOptionsForTariff[0].value,
      location: '',
    },
  });

  const selectedMapStyle = watch('map');

  // Handle location selection
  const handleLocationSelect = (value) => {
    const selectedLocationData = locationOptions.find(
      (option) => option.value === value,
    );
    if (selectedLocationData && mapRef.current) {
      mapRef.current.flyTo({
        center: [selectedLocationData.lng, selectedLocationData.lat],
        zoom: 8,
        essential: true,
      });
    }
  };

  useEffect(() => {
    if (!mapContainerRef.current) return;

    const newMap = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: selectedMapStyle,
      center: [78.9629, 20.5937], // Center coordinates of India
      zoom: 4, // Adjusted zoom level to show India clearly
    });

    mapRef.current = newMap;

    // Add markers for each location
    sampleLocations.forEach((location) => {
      // Create a container for marker and label
      const container = document.createElement('div');
      container.className = 'marker-container';

      // Create the label
      const label = document.createElement('div');
      label.className = 'marker-label';
      label.textContent = location.name;
      container.appendChild(label);

      // Create the custom marker
      const marker = document.createElement('div');
      marker.className = 'custom-marker';
      marker.innerHTML = `
        <div class="marker-symbol">
          <svg viewBox="0 0 24 24" width="16" height="16">
            <text x="12" y="14" text-anchor="middle" class="dollar-sign" fill="#f59e0b">$</text>
          </svg>
        </div>
      `;
      container.appendChild(marker);

      // Add click event to the container
      container.addEventListener('click', () => {
        setSelectedPort(location);
        setIsModalVisible(true);
      });

      // Add the marker to the map
      new mapboxgl.Marker(container)
        .setLngLat([location.lng, location.lat])
        .addTo(newMap);
    });

    return () => newMap.remove();
  }, [selectedMapStyle]);

  // Add styles for the markers and labels
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      .marker-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        transform: translateY(-50%);
        cursor: pointer;
      }
      .marker-label {
        background-color: #3B9FF3;
        padding: 1px 3px;
        border-radius: 2px;
        font-size: 8px;
        color: white;
        white-space: nowrap;
        margin-bottom: 2px;
        pointer-events: none;
      }
      .custom-marker {
        width: 24px;
        height: 24px;
        background-color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        border: 2px solid #1a365d;
      }
      .marker-symbol {
        display: flex;
        margin-top: 3px;
        align-items: center;
        justify-content: center;
      }
      .dollar-sign {
        font-size: 12px;
        font-weight: bold;
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const toggleFullScreen = () => {
    const elem = mapContainerRef.current;
    if (!document.fullscreenElement) {
      elem.requestFullscreen();
      setIsFullScreen(true);
    } else {
      document.exitFullscreen();
      setIsFullScreen(false);
    }
  };

  return (
    <div className="relative w-full h-[600px] flex item-center">
      {/* UI Controls */}
      <div className="absolute top-2 left-2 z-50 bg-white p-1 rounded shadow-lg flex items-center gap-2">
        {/* Location Search Dropdown */}
        <div className="w-[200px] mr-2">
          <Controller
            name="location"
            control={control}
            render={({ field }) => (
              <PrlSelect
                {...field}
                size="small"
                className="w-full text-[10px]"
                placeholder="Search Location"
                options={locationOptions}
                onChange={(value) => {
                  setValue('location', value);
                  handleLocationSelect(value);
                }}
                showSearch
                filterOption={(input, option) => {
                  const label = option?.label as string;
                  return label?.toLowerCase().includes(input.toLowerCase());
                }}
              />
            )}
          />
        </div>

        {/* Instruction Text */}
        <div className="text-[7px] text-gray-600 bg-gray-100 rounded p-1">
          <p>
            <strong>Zoom In:</strong> Scroll forward with the mouse wheel.
          </p>
          <p>
            <strong>Zoom Out:</strong> Scroll backward with the mouse wheel.
          </p>
        </div>

        {/* Dropdown and Fullscreen Button */}
        <div className="flex items-center">
          <div className="w-[100px] mr-1">
            <Controller
              name="map"
              control={control}
              render={({ field }) => (
                <PrlSelect
                  {...field}
                  size="small"
                  className="w-full text-[10px]"
                  placeholder="Select Map"
                  options={mapStyleOptionsForTariff}
                  onChange={(value) => setValue('map', value)}
                />
              )}
            />
          </div>
          <Tooltip placement="right" title="Full Screen">
            <img
              src={FullscreenAgGrid}
              className="w-6 h-6 cursor-pointer"
              alt="icon"
              {...accessibleOnClick(async (e) => {
                e.stopPropagation();
                toggleFullScreen();
              })}
            />
          </Tooltip>
        </div>
      </div>

      {/* Map Container */}
      <div
        ref={mapContainerRef}
        className={`border border-gray-300 absolute inset-0 w-full ${
          isFullScreen ? 'h-screen' : 'h-[600px]'
        }`}
      />

      {/* Tariff Modal */}
      <Modal
        title={
          <div
            className="flex items-center justify-between w-full cursor-move bg-[#3B9FF3] text-white px-5 py-1 rounded-t-lg shadow-md"
            {...accessibleHover(
              () => disabled && setDisabled(false),
              () => setDisabled(true),
              0,
            )}
          >
            <span className="text-[10px] font-semibold">
              Port Tariff Details - {selectedPort?.name}
            </span>
            <button
              className="text-white hover:text-gray-300 transition-colors duration-200"
              onClick={() => setIsModalVisible(false)}
            >
              <img src={icCloseCircle} alt="Close" className="w-5 h-5" />
            </button>
          </div>
        }
        open={isModalVisible}
        width={'40%'}
        style={{ top: 30 }}
        onCancel={() => setIsModalVisible(false)}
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
        {selectedPort && <TariffTable portName={selectedPort.name} />}
      </Modal>
    </div>
  );
};

export default PortTariff;
