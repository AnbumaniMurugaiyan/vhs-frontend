import {
  icCargoShip,
  icClock,
  icMac,
  icNotes,
  icPort,
  icRoute,
  icSolvermindsLogoNoBG,
  icSwap,
} from '@/assets/images';
import { PrlButton } from '@/components';
import { PrlSelect } from '@/components/form-fields';
import {
  getFontSize,
  getRandomInt,
  phrases,
  getDisabledDate,
  handleSwap,
} from '@/constants/common.const';
import pdfUrl from '@/pages/auth/sss-terms_and_conditions.pdf';
import { useAppSelector } from '@/store';
import { SearchOutlined } from '@ant-design/icons';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Col, DatePicker, Row, Typography } from 'antd';
import dayjs from 'dayjs';
import { FC, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router-dom';
import { TypeAnimation } from 'react-type-animation';
import * as yup from 'yup';
import '../schedule/schedule.scss';
import StatsSection from './StatsSection';
import './home.scss';
import { ROUTES } from '@/routes/route';
import { DisplayErrorMsg } from '../Common';
import { useNameOptions } from '@/hooks/useNameOptions';

// Removed antd Select; using PrlSelect instead
const { Text } = Typography;

const Home: FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [disableButton, setDisableButton] = useState(false);
  const [randomNumbers, setRandomNumbers] = useState(0);
  const currentDate = dayjs();
  const isAuthenticated = useAppSelector((state) => !!state?.auth?.user?.token);

  useEffect(() => {
    if (location?.pathname.includes('/home')) {
      const interval = setInterval(() => {
        const randomNumber = getRandomInt(8); // Generates a number between 0 and 7
        setRandomNumbers(randomNumber);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [location?.pathname]);

  const defaultValues = {
    loadPort: '',
    dischargePort: '',
    frequency: '2_weeks',
    arriveBy: null,
    departBy: currentDate,
    transportType: 'Direct',
  };

  // Validation schema using Yup
  const schema = yup.object({
    loadPort: yup.string().required('Origin is required.'),
    dischargePort: yup.string().required('Destination is required.'),
    frequency: yup.string().nullable(),
    arriveBy: yup.date().nullable(),
    departBy: yup.date().nullable(),
    transportType: yup.string().nullable(),
  });

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver<any>(schema),
    defaultValues,
  });

  const { data: fromPortOptions } = useNameOptions(
    'from-port-dropdown',
    isAuthenticated,
  );
  const { data: toPortOptions } = useNameOptions(
    'to-port-dropdown',
    isAuthenticated,
  );

  const watchLoadPort = watch('loadPort');
  const watchDischargePort = watch('dischargePort');

  useEffect(() => {
    if (
      watchLoadPort === watchDischargePort &&
      watchLoadPort !== '' &&
      watchDischargePort !== ''
    ) {
      setError('dischargePort', {
        message: 'Origin and Destination cannot be the same.',
      });
      setError('loadPort', {
        message: 'Origin and Destination cannot be the same.',
      });
      setDisableButton(true);
    } else {
      clearErrors('dischargePort');
      clearErrors('loadPort');
      setDisableButton(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watch('loadPort'), watch('dischargePort'), setError, clearErrors]);

  const onSubmit = (data: any) => {
    const { loadPort, dischargePort, frequency, departBy } = data;
    const loadPortData = fromPortOptions?.filter((item: any) => {
      if (item.value === loadPort) {
        return item;
      }
    });

    const dischargePortData = toPortOptions?.filter((item: any) => {
      if (item.value === dischargePort) {
        return item;
      }
    });

    let parse_date = dayjs(new Date()).format('YYYY-MM-DD');
    if (departBy) {
      parse_date = dayjs(data.departBy).format('YYYY-MM-DD');
    }

    const newData = {
      loadPort: loadPort,
      dischargePort: dischargePort,
      frequency: frequency,
      loadPortLabel: loadPortData[0]['label'],
      dischargePortLabel: dischargePortData[0]['label'],
      etd: parse_date,
    };

    const params = new URLSearchParams(
      Object.entries(newData).filter(
        ([, value]) => value !== null && value !== '',
      ),
    ).toString();
    navigate(`${ROUTES.scheduleList}?${params}`);
  };

  return (
    <div className="bg-gray-100 font-sans w-screen overflow-x-hidden  relative">
      <div className="w-full min-h-[calc(100vh-26px)] mt-5 bg-gray-100 flex justify-center items-center px-2 py-8">
        {/* Combined Container */}
        <div className="bg-white shadow-lg rounded-lg w-full md:w-[90%] lg:w-[90%] flex flex-col">
          {/* Welcome Section */}
          <div className="text-center flex justify-center items-center">
            <div className="lg:w-[70%] pl-5 md:pl-10 ">
              <div className="flex justify-left items-center">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-left font-bold text-[#002E5B] mb-1">
                  Welcome to SSS
                </h1>
              </div>

              <p className={`text-left gradient-${randomNumbers}`}>
                <TypeAnimation
                  sequence={phrases}
                  wrapper="span"
                  speed={50}
                  style={{
                    fontSize: getFontSize(),
                    display: 'inline-block',
                  }}
                  repeat={Infinity}
                />
              </p>

              <p className="text-gray-600 text-xs sm:text-sm md:text-base lg:text-lg text-left leading-relaxed w-full sm:w-[90%] md:w-[80%] lg:w-[70%] pr-2 mb-4 mt-10">
                Designed to simplify the complexities of global container
                shipping, our platform ensures you have complete control over
                your logistics and seamless operations.
              </p>
            </div>

            <div>
              <img
                src={icMac}
                alt="Monitor"
                className="mx-auto w-full max-w-[300px] hidden lg:block"
              />
            </div>
          </div>

          {/* Input Fields Section */}
          {isAuthenticated && (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="xl:w-full xl:px-16 xl:py-6 md:w-[90vw] md:px-8 md:py-6 sm:px-5 px-6 py-3"
            >
              {/* Header */}
              <div className="flex items-center">
                <h2 className="text-lg md:text-xl font-bold text-gray-700">
                  Provide schedule details to get started
                </h2>
              </div>

              {/* Form */}
              <Row gutter={[16, 16]} align="middle">
                {/* Origin */}
                <Col xs={24} sm={10} md={5}>
                  <label
                    htmlFor="loadPort"
                    className="block text-[#002E5B] font-semibold "
                  >
                    <span className="text-[12px]">Origin</span>{' '}
                    <span className="text-red-500 text-[10px] absolute -top-0.1">
                      *
                    </span>
                  </label>
                  <Controller
                    name="loadPort"
                    control={control}
                    render={({ field }) => (
                      <PrlSelect
                        options={fromPortOptions}
                        placeholder="Select Origin"
                        {...field}
                      />
                    )}
                  />
                  {errors.loadPort && (
                    <Text type="danger">
                      <span>{DisplayErrorMsg(errors.loadPort.message)}</span>
                    </Text>
                  )}
                </Col>

                {/* Swap Icon */}
                <Col
                  xs={24}
                  sm={4}
                  md={2}
                  className="flex mt-6 justify-center items-end"
                >
                  <Button
                    name="swap"
                    type="default"
                    shape="circle"
                    icon={
                      <img
                        src={icSwap}
                        alt="Swap"
                        className=" w-3 h-4 cursor-pointer"
                      />
                    }
                    onClick={() => handleSwap({ watch, setValue })}
                    className="border border-gray-300"
                  />
                </Col>

                {/* Destination */}
                <Col xs={24} sm={10} md={5}>
                  <label
                    htmlFor="dischargePort"
                    className="block text-[#002E5B] font-semibold "
                  >
                    <span className="text-[12px]">Destination</span>{' '}
                    <span className="text-red-500 text-[10px] absolute -top-0.1">
                      *
                    </span>
                  </label>
                  <Controller
                    name="dischargePort"
                    control={control}
                    render={({ field }) => (
                      <PrlSelect
                        options={toPortOptions}
                        placeholder="Select Destination"
                        {...field}
                      />
                    )}
                  />
                  {errors.dischargePort && (
                    <Text type="danger">
                      {DisplayErrorMsg(errors.dischargePort.message)}
                    </Text>
                  )}
                </Col>

                {/* Departure */}
                <Col xs={8} sm={4} md={3} lg={3}>
                  <label
                    htmlFor="departBy"
                    className="block text-[#002E5B] font-semibold "
                  >
                    <span className="text-[12px]">Departure</span>
                  </label>
                  <Controller
                    name="departBy"
                    control={control}
                    render={({ field }) => (
                      <DatePicker
                        {...field}
                        className="w-full"
                        format="DD/MM/YYYY"
                        disabledDate={getDisabledDate()}
                        placeholder="Select Date"
                      />
                    )}
                  />
                </Col>

                {/* Frequency */}
                <Col className="mt-0.5" xs={8} sm={4} md={3} lg={3}>
                  <label
                    htmlFor="frequency"
                    className="block text-[#002E5B] font-semibold "
                  >
                    <span className="text-[12px]">Range</span>
                  </label>
                  <Controller
                    name="frequency"
                    control={control}
                    render={({ field }) => (
                      <PrlSelect
                        {...field}
                        className="w-full h-7"
                        options={[
                          { value: '1_week', label: '1 Week' },
                          { value: '2_weeks', label: '2 Weeks' },
                          { value: '3_weeks', label: '3 Weeks', disabled: true },
                          { value: '4_weeks', label: '4 Weeks', disabled: true },
                        ]}
                      />
                    )}
                  />
                </Col>

                {/* Submit Button */}
                <Col xs={12} sm={12} md={4} className="flex justify-start mt-5">
                  <Button
                    type="primary"
                    htmlType="submit"
                    size="small"
                    disabled={!isAuthenticated || disableButton}
                    className="bg-[#3B9FF3] w-[100px] h-7 text-white leading-7"
                  >
                    <SearchOutlined />
                    <span className="text-[12px]">Search</span>
                  </Button>
                </Col>
              </Row>
            </form>
          )}
        </div>
      </div>
      {/* Why Choose Section */}
      <section className="px-12 md:px-16">
        <h3 className="text-[10px] text-[#194F82] sm:text-[18px] font-bold text-center mb-6">
          Enhance Your Logistics with Advanced Features
        </h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-8">
          {/* Feature Card 3 */}
          <div className="feature-card border border-b-4 border-[#56ACE0]  p-6 text-center shadow-lg hover:shadow-xl transition duration-300 cursor-pointer">
            <img src={icRoute} alt="Route" className="h-7 w-7 mx-auto mb-2" />
            <h4 className="font-semibold text-[10px] text-black pb-2">
              OPTIMIZE YOUR ROUTES WITH PRECISION
            </h4>
            <div className="text-[10px] text-gray-800">
              Our Schedule Optimizer is designed to retrieve and format route
              data based on port pairs, ensuring you have the most efficient and
              accurate routing information at your fingertips. This feature
              helps streamline your logistics planning and enhances operational
              efficiency.
            </div>
          </div>

          {/* Feature Card 2 */}
          <div className="feature-card border border-b-4 border-[#56ACE0]  p-6 text-center shadow-lg hover:shadow-xl transition duration-300 cursor-pointer">
            <img
              src={icPort}
              alt="Performance"
              className="h-7 w-7 mx-auto mb-2"
            />
            <h4 className="font-semibold text-[10px] text-black pb-2">
              IN-DEPTH PORT INFORMATION
            </h4>
            <div className="text-[10px] text-gray-800">
              We gather and organize comprehensive details about ports
              worldwide, making it easy for you to access crucial information.
              From port facilities to operational hours, our database ensures
              you have all the necessary details to plan your shipments
              efficiently.
            </div>
          </div>

          {/* Feature Card 6 */}
          <div className="feature-card border border-b-4 border-[#56ACE0]  p-6 text-center shadow-lg hover:shadow-xl transition duration-300 cursor-pointer">
            <img
              src={icCargoShip}
              alt="Favorite"
              className="h-7 w-7 mx-auto mb-2"
            />
            <h4 className="font-semibold text-[10px] text-black pb-2">
              DETAILED VESSEL INFORMATION
            </h4>
            <div className="text-[10px] text-gray-800">
              Our platform compiles extensive information about vessels,
              including specifications, capacities, and operational details.
              This feature allows you to choose the right vessel for your needs,
              ensuring your cargo is transported safely and efficiently.
            </div>
          </div>

          {/* Feature Card 1 */}
          <div className="feature-card border-b-4 border-[#56ACE0] text-black border  p-6 text-center shadow-lg hover:shadow-xl transition duration-300 cursor-pointer">
            <img src={icClock} alt="Clock" className="h-7 w-7 mx-auto mb-2" />
            <h4 className="font-semibold text-[10px] text-black pb-2">
              REAL-TIME VESSEL TRACKING
            </h4>
            <div className="text-[10px] text-gray-800">
              Stay updated with our real-time vessel tracking feature.
              Integrated directly onto the map, this tool provides live updates
              on vessel locations, allowing you to monitor your shipments and
              make informed decisions with ease.
            </div>
            <div className="text-[10px] text-[#3B9FF3] ">
              Upcoming Feature...
            </div>
          </div>

          {/* Feature Card 4 */}
          <div className="feature-card border border-b-4 border-[#56ACE0]  p-6 text-center shadow-lg hover:shadow-xl transition duration-300 cursor-pointer">
            <img
              src={icNotes}
              alt="Notifications"
              className="h-6 w-6 mx-auto mb-2"
            />
            <h4 className="font-semibold text-[10px] text-black pb-2">
              COMPREHENSIVE PORT TARIFF INFORMATION
            </h4>
            <div className="text-[10px] text-gray-800">
              Access detailed port tariff information directly in SSS. This
              feature provides transparent and up-to-date tariff information,
              helping you plan your logistics costs more effectively and avoid
              unexpected expenses.
            </div>
            <div className="text-[10px] text-[#3B9FF3] ">
              Upcoming Feature...
            </div>
          </div>
        </div>
      </section>

      <div className="mt-10">
        <StatsSection />
      </div>

      {/* Call to Action Section */}
      <section className="bg-gray-200 border-t text-black py-16 px-4 md:px-16 text-center">
        <h3 className="text-2xl text-[#194F82] sm:text-3xl font-semibold mb-2">
          Transform Your Logistics with Schedule Sync Service
        </h3>
        <p className="text-sm sm:text-base mb-6 max-w-3xl mx-auto">
          Our platform provides state-of-the-art tools for route optimization,
          real-time updates, and detailed analytics to help you take control of
          your logistics operations. Enhance efficiency and save costs with the
          most advanced schedule management solution.
        </p>
        <PrlButton onClick={() => navigate(ROUTES.signUp)}>
          <div className="font-semibold rounded-md p-2 text-white text-sm">
            Get Started Now
          </div>
        </PrlButton>
      </section>
      <footer className="bg-gray-900 text-gray-400 py-4 sm:px-40">
        <div className=" mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          {/* Left Section */}
          <div className="text-center flex md:text-left mb-4 md:mb-0">
            <img
              className="w-16 h-16 bg-grey-100"
              src={icSolvermindsLogoNoBG}
              alt="Loading..."
            />
            <div className="ml-4 text-left">
              <div className="text-white font-bold text-sm">
                Schedule Sync Service
              </div>
              <p className="text-[10px]">
                Plot 2B-4, 7th Cross Street, SIPCOT IT Park, OMR, Siruseri,
                Chennai, Tamil Nadu, India - 603 103.
              </p>
              <p className="text-[10px]">
                <strong>IN:</strong> +91-44-42020233
                <br />
                <strong>Mail to:</strong>{' '}
                <a
                  href="mailto:schedulesync@solverminds.net"
                  className="hover:text-white text-blue-400  transition-colors"
                >
                  sss@solverminds.com
                </a>
              </p>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex justify-center items-center space-x-6">
            <div className="mt-2 md:mt-0">
              <h3 className="text-white text-center text-[10px] font-bold mb-2">
                Follow us on
              </h3>

              <div className="flex justify-center items-center space-x-4">
                <a
                  target="_blank"
                  href="https://www.facebook.com/solverminds/"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="Facebook"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22.675 0h-21.35C.597 0 0 .592 0 1.326v21.348C0 23.407.597 24 1.326 24h11.494v-9.294H9.691v-3.623h3.129v-2.673c0-3.1 1.895-4.788 4.664-4.788 1.325 0 2.463.099 2.794.144v3.238l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.316h3.59l-.468 3.623h-3.122V24h6.116c.729 0 1.325-.592 1.325-1.326V1.326C24 .592 23.403 0 22.675 0z" />
                  </svg>
                </a>
                <a
                  target="_blank"
                  href="https://x.com/SOLVERMINDS"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="Twitter"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    className="bi w-4 h-3 bi-twitter-x"
                    viewBox="0 0 16 16"
                  >
                    <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z" />
                  </svg>
                </a>
                <a
                  target="_blank"
                  href="https://in.linkedin.com/company/solverminds-solutions-and-technologies/"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.327-.027-3.042-1.855-3.042-1.858 0-2.144 1.451-2.144 2.952v5.659h-3.554V8.444h3.415v1.645h.049c.477-.899 1.637-1.848 3.369-1.848 3.602 0 4.268 2.37 4.268 5.455v6.756zM5.337 7.433c-1.144 0-2.069-.925-2.069-2.07 0-1.142.925-2.068 2.069-2.068 1.142 0 2.068.926 2.068 2.068 0 1.144-.926 2.07-2.068 2.07zm1.774 13.019H3.563V8.444h3.548v12.008zm15.392-20H1.614C.723 0 0 .728 0 1.627v20.729C0 23.272.722 24 1.614 24h20.89c.894 0 1.615-.728 1.615-1.627V1.627C24 .728 23.389 0 22.504 0z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-1 px-4 border-t border-gray-800 pt-4 text-center text-[10px] flex flex-col md:flex-row justify-between items-center">
          <div>
            Copyright © {new Date().getFullYear()} Solverminds Solutions and
            Technologies Pvt. All rights reserved
          </div>
          <div className="mt-2 md:mt-0">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={pdfUrl}
              className="hover:text-white text-[10px] text-blue-400 transition-colors inline-block"
            >
              Terms
            </a>
            <span className="mx-1 text-gray-400" aria-hidden="true">
              |
            </span>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={pdfUrl}
              className="hover:text-white text-[10px] text-blue-400 transition-colors inline-block"
            >
              Privacy
            </a>
            <span className="mx-1 text-gray-400" aria-hidden="true">
              |
            </span>
            <a
              href="https://www.solverminds.com/about-solverminds/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white text-[10px] text-blue-400  transition-colors"
            >
              About
            </a>
            <span className="mx-1 text-gray-400" aria-hidden="true">
              |
            </span>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.solverminds.com/contacts/"
              className="hover:text-white text-[10px] text-blue-400  transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
