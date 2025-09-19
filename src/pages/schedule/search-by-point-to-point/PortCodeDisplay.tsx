import { icTooltip, LeftArrow, SailingShip } from '@/assets/images';
import { SmallLoading } from '@/components/Loading';
import {
  uniqueId,
  portStatusLegend,
  getFullPortDetails,
  getRandomColor,
} from '@/constants/common.const';
import { motion } from 'framer-motion';
import { Tooltip } from 'antd';
import moment from 'moment';
import { useEffect, useRef } from 'react';
import { accessibleOnClick } from '@/helpers/accesibleOnClick.helper';

const PortCodeDisplay = ({ portData, loading, setPortCode }) => {
  const { Intermediate_Ports } = portData;

  const fullPortCodeData = getFullPortDetails(portData);

  const scrollContainerRef = useRef(null);
  const sailingPortRef = useRef(null);
  // Function to generate random colors

  // Scroll handler
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -100, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 100, behavior: 'smooth' });
    }
  };

  const updatePortSchedule = (portSchedule) => {
    const now = moment(); // Get the current date and time
    let isSailingAdded = false; // Flag to track if we have added the first future date

    return portSchedule.map((port) => {
      const departDate = moment(port.Departure_Date, 'DD-MM-YYYY HH:mm:ss');

      if (!isSailingAdded && departDate.isAfter(now)) {
        isSailingAdded = true; // Mark that we have found the first future date
        return { ...port, isSailing: true };
      }

      return { ...port, isSailing: false };
    });
  };

  const updatedPortSchedule = updatePortSchedule(fullPortCodeData);

  // Auto-scroll to the first sailing port when the component mounts
  useEffect(() => {
    if (sailingPortRef.current && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const sailingPort = sailingPortRef.current;

      // Calculate scroll position for smooth scrolling
      const scrollOffset =
        sailingPort.offsetLeft -
        container.offsetWidth / 2 +
        sailingPort.offsetWidth / 2;

      container.scrollTo({
        left: scrollOffset,
        behavior: 'smooth',
      });
    }
  }, [updatedPortSchedule]);

  const handleScroll = () => {};

  return (
    <div>
      {loading && (
        <div className="pb-2 flex justify-center items-center font-bold mt-2">
          Route Details Loading...
          <SmallLoading />
        </div>
      )}
      {Intermediate_Ports?.length > 0 && !loading && updatedPortSchedule ? (
        <div className="h-250px">
          <div>
            <div className="flex relative justify-center items-center">
              <div className="flex left-0 bottom-0 absolute items-center space-x-2 px-12">
                {portStatusLegend?.map((status) => (
                  <div key={uniqueId()} className="flex items-center space-x-2">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${status.color}`}
                    ></span>
                    <span className="text-gray-700 font-medium text-[8px]">
                      {status.label}
                    </span>
                  </div>
                ))}
              </div>
              <h5 className="font-bold">Route Details</h5>
              <Tooltip
                placement="top"
                title="Click on the port code to view port information"
              >
                <img
                  src={icTooltip}
                  alt="icInfoCircle"
                  className="ml-1 h-3 w-3"
                />
              </Tooltip>
            </div>
          </div>
          <div className="px-8 flex items-center gap-2 py-1 pb-4">
            <div className="mt-6">
              <Tooltip placement="top" title="Scroll Left">
                {/* Left Arrow */}
                <button
                  onClick={scrollLeft}
                  className="px-2 py-1 pt-1.5 rounded-full focus:outline-none"
                >
                  <img
                    src={LeftArrow}
                    alt="Left Arrow"
                    className="w-9 h-[30px]"
                  />
                </button>
              </Tooltip>
            </div>

            {/* Scrollable Container */}
            <motion.div
              ref={scrollContainerRef}
              className="flex overflow-x-auto gap-2 px-2 scrollbar-hide w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {updatedPortSchedule?.map((port, index) => {
                const departDate = port?.Departure_Date;
                const isSailingPort = port?.isSailing;

                return (
                  <motion.div
                    ref={
                      isSailingPort && !sailingPortRef.current
                        ? sailingPortRef
                        : null
                    }
                    className="flex flex-col mb-1 justify-center items-center"
                    initial={{ scale: 0.9 }}
                    animate={{ scale: isSailingPort ? 1.1 : 1 }}
                    transition={{ duration: 0.3 }}
                    key={uniqueId()}
                  >
                    {isSailingPort && (
                      <motion.img
                        src={SailingShip}
                        alt=""
                        className="w-8 h-8"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                      />
                    )}
                    <Tooltip
                      key={uniqueId()}
                      placement="top"
                      className="z-999"
                      title={
                        <div>
                          <h3 className="text-[11px] font-bold mb-2 text-center">
                            {port?.Port}
                          </h3>
                          <p className="text-[9px]">
                            <strong>Terminal:</strong> {port?.Terminal}
                          </p>
                          <p className="text-[9px]">
                            <strong>Arrival:</strong> {port?.Arrival_Date}
                          </p>
                          <p className="text-[9px]">
                            <strong>Departure:</strong> {port?.Departure_Date}
                          </p>
                        </div>
                      }
                    >
                      <div
                        {...accessibleOnClick(() => {
                          setPortCode(port?.Port_Code);
                          handleScroll();
                        })}
                        key={uniqueId()}
                        className={`flex items-center ${
                          !isSailingPort && 'mt-8'
                        } rounded-sm ${getRandomColor(index, departDate)}`}
                      >
                        {/* Port Code Display */}
                        <motion.div
                          className="relative flex items-center justify-center w-16 h-6 text-[10px] font-bold text-white rounded-lg"
                          initial={{ scale: 0.9 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          {port?.Port_Code}
                        </motion.div>
                      </div>
                    </Tooltip>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Right Arrow */}
            <div className="mt-6">
              <Tooltip placement="top" title="Scroll Right">
                <button
                  onClick={scrollRight}
                  className="px-2 py-1 pt-1.5 rounded-full focus:outline-none"
                >
                  <img
                    src={LeftArrow}
                    alt="Right Arrow"
                    className="w-9 rotate-180 h-[30px]"
                  />
                </button>
              </Tooltip>
            </div>
          </div>
        </div>
      ) : (
        <></>
      )}
    </div>
  );
};

export default PortCodeDisplay;
