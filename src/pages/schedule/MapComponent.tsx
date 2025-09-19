import FullscreenAgGrid from '@/assets/images/icon/ag-grid/fullScreen.svg';
import { PrlSelect } from '@/components/form-fields';
import { MAPBOX_TOKEN, mapStyleOptions } from '@/constants/common.const';
import { accessibleOnClick } from '@/helpers/accesibleOnClick.helper';
import { Tooltip } from 'antd';
import mapboxgl from 'mapbox-gl';
import './map.scss';
import { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

mapboxgl.accessToken = MAPBOX_TOKEN;

const MapWithStyles = ({
  longitude,
  latitude,
  portInformation,
  portInfo = null,
}) => {
  const { port_name } = portInformation;
  const mapContainerRef = useRef(null);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const { control, watch, setValue } = useForm({
    defaultValues: { map: mapStyleOptions[0].value }, // Set default value to the first map style
  });

  const selectedMapStyle = watch('map'); // Get the selected map style

  useEffect(() => {
    if (!mapContainerRef.current) return;

    const newMap = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: selectedMapStyle, // Use watched value from form
      center: [longitude, latitude],
      zoom: 5,
    });

    new mapboxgl.Marker({ color: '#3B9FF3', draggable: false })
      .setLngLat([longitude, latitude])
      .setPopup(
        new mapboxgl.Popup({ offset: 25 }).setHTML(`<span>${port_name}</span>`),
      )
      .addTo(newMap)
      .togglePopup();

    return () => newMap.remove(); // Cleanup when component unmounts
  }, [longitude, latitude, port_name, selectedMapStyle]);

  // Toggle Full-Screen Mode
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

  useEffect(() => {
    setIsFullScreen(false);
  }, [isFullScreen]);

  const minimizeScreenSize = `${portInfo ? 'h-[420px]' : 'h-[440px]'}`;

  return (
    <div
      className={`relative w-full ${portInfo ? 'h-[420px]' : 'h-[440px]'} flex item-center`}
    >
      {/* UI Controls (Dropdown + Fullscreen Button) */}
      <div className="absolute top-2 left-2 z-50 bg-white p-1 rounded shadow-lg flex items-center gap-2">
        {/* Instruction Text */}
        <div className="text-[7px] text-gray-600 bg-gray-100 rounded p-1">
          <p>
            <strong>Zoom In:</strong> Scroll forward with the mouse wheel.
          </p>
          <p>
            <strong>Zoom Out:</strong> Scroll backward with the mouse wheel.
          </p>
        </div>

        {/* Dropdown and Fullscreen Button (Aligned Right) */}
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
                  options={mapStyleOptions}
                  onChange={(value) => setValue('map', value)}
                />
              )}
            />
          </div>
          <Tooltip placement="top" title="Full Screen">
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
        className={`border border-gray-300 absolute inset-0 w-full  ${
          isFullScreen ? 'h-screen' : minimizeScreenSize
        }`}
      />
    </div>
  );
};

export default MapWithStyles;
