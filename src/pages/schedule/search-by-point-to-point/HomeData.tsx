/* eslint-disable react-hooks/exhaustive-deps */
import { icSwap } from '@/assets/images';
import AntButton from '@/components/AntButton';
import ErrorMessage from '@/components/ErrorMessage';
import { PrlSelect } from '@/components/form-fields';
import {
  currentDate,
  getDisabledDate,
  handleSwap,
  sortByTransitTime,
} from '@/constants/common.const';
import { accessibleOnClick } from '@/helpers/accesibleOnClick.helper';
import { toastError } from '@/helpers/notification.helper';
import useEffectOnce from '@/hocs/useEffectOnce';
import { useAppSelector } from '@/store';
import { CaretDownOutlined, SearchOutlined } from '@ant-design/icons';
import { yupResolver } from '@hookform/resolvers/yup';
import { Col, DatePicker, Row } from 'antd';
import dayjs from 'dayjs';
import { useCallback, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
import * as yup from 'yup';
import '../schedule.scss';
import { requestWithJwt } from '@/api/request';
import { useNameOptions } from '@/hooks/useNameOptions';

// Removed antd Select; using PrlSelect instead

// Validation schema using Yup
const schema = yup.object().shape({
  loadPort: yup.string().required('Origin is required.'),
  dischargePort: yup.string().required('Destination is required.'),
  frequency: yup.string(),
  arriveBy: yup.date().nullable(),
  departBy: yup.date(),
  transportType: yup.string().nullable(),
});

const HomeData = ({
  setSearchLoading,
  loading,
  searchLoading,
  setLoading,
  setOriginalScheduleList,
  setIsApiCalled,
}) => {
  const defaultValues: any = {
    loadPort: '',
    dischargePort: '',
    frequency: '2_weeks',
    departBy: currentDate,
  };

  const {
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    clearErrors,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver<any>(schema),
    defaultValues,
  });
  const user: any = useAppSelector((state) => state.auth.user);
  const userEmail = user?.email;
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const [disableButton, setDisableButton] = useState(false);
  const [disableReset, setDisableReset] = useState(false);
  // Parse the query parameters into an object
  const paramData = Object.fromEntries(queryParams.entries());
  const isAuthenticated = useAppSelector((state) => !!state?.auth?.user?.token);

  const { data: fromPortOptions } = useNameOptions(
    'from-port-dropdown',
    isAuthenticated,
  );
  const { data: toPortOptions } = useNameOptions(
    'to-port-dropdown',
    isAuthenticated,
  );

  const sendUserSearchDetails = useCallback(
    async ({
      from_port,
      from_port_code,
      to_port,
      to_port_code,
      schedule_count,
      weeks,
    }) => {
      try {
        const requestBody = {
          from_port,
          from_port_code,
          to_port,
          to_port_code,
          schedule_count,
          user_email: userEmail,
          weeks,
        };

        await requestWithJwt.post(
          '/auth/api/update-search-history/',
          requestBody,
        );
      } catch (error) {
        console.error('Error fetching routes:', error);
      }
    },
    [userEmail],
  );

  const fetchRoutes = useCallback(async () => {
    try {
      setLoading(true);
      const from_port_code = paramData.loadPort;
      const to_port_code = paramData.dischargePort;
      const frequency = paramData.frequency?.split('_')[0] || 1;
      // Ensure parse_date is initialized safely
      let departure_date = dayjs(new Date()).format('YYYY-MM-DD');
      if (paramData.etd) {
        departure_date = dayjs(paramData.etd).format('YYYY-MM-DD');
      }

      // Manually construct the query string
      const queryParams =
        `from_port_code=${encodeURIComponent(from_port_code)}&` +
        `to_port_code=${encodeURIComponent(to_port_code)}&` +
        `frequency=${encodeURIComponent(frequency)}&` +
        `departure_date=${encodeURIComponent(departure_date)}`;

      const response: any = await requestWithJwt.get(
        `/auth/api/extract-route-details/?${queryParams}`,
      );

      if (response?.length === 0) {
        setSearchLoading(false);
        setOriginalScheduleList([]);
        toastError('No Schedules Found');
        return;
      } else {
        const sortedRecords = sortByTransitTime(response || []);
        const filteredRecords = sortedRecords?.filter(
          (item) => item?.Total_Transit_Days > 0,
        );
        setOriginalScheduleList(filteredRecords);
        const schedule_count = response?.length || 1;
        const weeks = paramData.frequency?.split('_')[0] || 2;
        const loadPortData = fromPortOptions?.filter((item: any) => {
          if (item.value === watch('loadPort')) {
            return item;
          }
        });

        const dischargePortData = toPortOptions?.filter((item: any) => {
          if (item.value === watch('dischargePort')) {
            return item;
          }
        });

        const from_port = paramData.loadPortLabel || loadPortData[0]['label'];
        const to_port =
          paramData.dischargePortLabel || dischargePortData[0]['label'];

        sendUserSearchDetails({
          from_port,
          from_port_code,
          to_port,
          to_port_code,
          schedule_count,
          weeks,
        });
      }
    } catch (error) {
      console.log('Error fetching routes:', error);
      setOriginalScheduleList([]);
      toastError(`The server is busy. Please try again.`);
      // Try to parse error response if it's a JSON string
      let errorMessage = 'An unexpected error occurred while fetching routes.';

      if (error?.code.includes('token_not_valid')) {
        errorMessage = 'Your session has expired. Please log in again.';
      }

      toastError(errorMessage);
    } finally {
      setLoading(false);
      setSearchLoading(false);
      setIsApiCalled(true);
    }
  }, [
    paramData.etd,
    paramData.dischargePort,
    paramData.frequency,
    paramData.loadPort,
    setOriginalScheduleList,
    sendUserSearchDetails,
    setIsApiCalled,
    setLoading,
    setOriginalScheduleList,
    setSearchLoading,
  ]);

  useEffect(() => {
    if (paramData?.loadPort && paramData?.dischargePort) {
      fetchRoutes();
    }
  }, [fetchRoutes, paramData?.dischargePort, paramData?.loadPort]);

  const setDate: any = (date) => dayjs(date);

  useEffectOnce(() => {
    if (Object.keys(paramData).length > 0) {
      try {
        const arrivalData = paramData.eta;
        const departureData = paramData.etd;

        setValue('loadPort', paramData.loadPort || '');
        setValue('dischargePort', paramData.dischargePort || '');
        setValue('frequency', paramData.frequency || '2_weeks');

        // Removed arriveBy field from form; ignore arrival param

        if (departureData) {
          setValue('departBy', setDate(departureData));
        }
      } catch (error) {
        console.error('Error processing query params:', error);
      }
    }
  });

  useEffect(() => {
    const loadPort = watch('loadPort');
    const dischargePort = watch('dischargePort');

    if (loadPort === dischargePort && loadPort !== '' && dischargePort !== '') {
      setError('dischargePort', {
        type: 'custom',
        message: 'Origin and Destination ports cannot be the same.',
      });
      setError('loadPort', {
        type: 'custom',
        message: 'Origin and Destination ports cannot be the same.',
      });
      setDisableButton(true);
    } else {
      clearErrors('dischargePort');
      clearErrors('loadPort');
      setDisableButton(false);
    }
  }, [watch('loadPort'), watch('dischargePort')]);

  useEffect(() => {
    const loadPort = watch('loadPort');
    const dischargePort = watch('dischargePort');
    const frequency = watch('frequency');
    const departBy = watch('departBy');
    const currentDate = dayjs();

    if (
      loadPort === '' &&
      dischargePort === '' &&
      frequency === '2_weeks' &&
      dayjs(departBy).isSame(currentDate, 'day') // Compare only the date part
    ) {
      setDisableReset(true);
    } else {
      setDisableReset(false);
    }
  }, [
    watch('loadPort'),
    watch('dischargePort'),
    watch('frequency'),
    watch('departBy'),
  ]);

  const onSubmit = useCallback(
    async (data: any) => {
      try {
        setSearchLoading(true);

        const from_port_code = data.loadPort || '';
        const to_port_code = data.dischargePort || '';
        if (!from_port_code || !to_port_code) {
          toastError(
            'Please provide both origin and destination port details.',
          );
          setSearchLoading(false);
          return;
        }

        const frequency = data.frequency?.split('_')[0] || 1;
        let departure_date = dayjs(new Date()).format('YYYY-MM-DD');
        if (data.departBy) {
          departure_date = dayjs(data.departBy).format('YYYY-MM-DD');
        }
        const queryParams = new URLSearchParams({
          from_port_code,
          to_port_code,
          frequency,
          departure_date,
        }).toString();

        const response: any = await requestWithJwt.get(
          `/auth/api/extract-route-details/?${queryParams}`,
        );

        if (response?.length === 0) {
          setSearchLoading(false);
          setOriginalScheduleList([]);
          toastError('No Schedules Found');
          return;
        } else {
          const sortedRecords = sortByTransitTime(response || []);
          const filteredRecords = sortedRecords?.filter(
            (item) => item?.Total_Transit_Days > 0,
          );
          setOriginalScheduleList(filteredRecords);
          setSearchLoading(false);
          const schedule_count = response?.length || 1;
          const weeks = paramData.frequency?.split('_')[0] || 2;

          const loadPortData = fromPortOptions?.filter((item: any) => {
            if (item.value === watch('loadPort')) {
              return item;
            }
          });

          const dischargePortData = toPortOptions?.filter((item: any) => {
            if (item.value === watch('dischargePort')) {
              return item;
            }
          });

          const from_port =
            paramData.loadPortLabel || loadPortData[0]['label'].split(' - ')[1];
          const to_port =
            paramData.dischargePortLabel ||
            dischargePortData[0]['label'].split(' - ')[1];

          sendUserSearchDetails({
            from_port,
            from_port_code,
            to_port,
            to_port_code,
            schedule_count,
            weeks,
          });
        }
      } catch (error) {
        setOriginalScheduleList([]);
        console.error('Error fetching routes:', { error });
        toastError(`The server is busy. Please try again.`);
      } finally {
        setIsApiCalled(true);
        setSearchLoading(false);
      }
    },
    [setIsApiCalled, setOriginalScheduleList, setSearchLoading],
  );

  return (
    <div className="bg-white border border-gray-200  px-2">
      <form onSubmit={handleSubmit(onSubmit)}>
        <Row gutter={[12, 0]} align={'middle'}>
          {/* Origin */}
          <Col xs={24} sm={10} md={4}>
            <label
              htmlFor="loadPort"
              className="text-[#002E5B] font-bold text-[10px]"
            >
              Origin
            </label>
            <Controller
              name="loadPort"
              control={control}
              render={({ field }) => (
                <PrlSelect
                  {...field}
                  size="small"
                  className="w-full text-[10px]"
                  disabled={loading || searchLoading}
                  placeholder="Select Origin"
                  options={fromPortOptions}
                />
              )}
            />
            <ErrorMessage error={errors.loadPort} />
          </Col>

          {/* Swap Icon */}
          <Col
            xs={24}
            sm={4}
            md={1}
            className="flex justify-center items-center sm:mt-0"
          >
            <img
              src={icSwap}
              alt="Swap"
              className="w-[40px] lg:mt-5 h-[16px] cursor-pointer"
              {...accessibleOnClick(() => {
                handleSwap({ watch, setValue });
              })}
            />
          </Col>

          {/* Destination */}
          <Col xs={24} sm={10} md={4}>
            <label
              htmlFor="dischargePort"
              className="text-[#002E5B] font-bold text-[10px]"
            >
              Destination
            </label>
            <Controller
              name="dischargePort"
              control={control}
              render={({ field }) => (
                <PrlSelect
                  {...field}
                  size="small"
                  className="w-full text-[10px]"
                  disabled={loading || searchLoading}
                  placeholder="Select Destination"
                  options={toPortOptions}
                />
              )}
            />
            <ErrorMessage error={errors.dischargePort} />
          </Col>

          {/* Depart By */}
          <Col xs={8} sm={4} md={3} lg={2}>
            <label
              htmlFor="departBy"
              className="text-[#002E5B] font-bold text-[10px]"
            >
              Depart By
            </label>
            <Controller
              name="departBy"
              control={control}
              render={({ field }) => (
                <DatePicker
                  size="middle"
                  {...field}
                  className="w-full text-xs"
                  format="DD/MM/YYYY"
                  disabledDate={getDisabledDate()}
                  disabled={loading || searchLoading}
                />
              )}
            />
          </Col>

          {/* Frequency */}
          <Col xs={8} sm={4} md={3} lg={2}>
            <label
              htmlFor="frequency"
              className="text-[#002E5B] font-bold text-[10px]"
            >
              Range
            </label>
            <Controller
              name="frequency"
              control={control}
              render={({ field }) => (
                <PrlSelect
                  {...field}
                  size="small"
                  className="w-full text-xs"
                  disabled={loading || searchLoading}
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
          <Col xs={8} sm={4} md={3} lg={2}>
            <div className="h-[5px]" />
            <div className="mt-4 sm:mt-4">
              <AntButton
                htmlType="submit"
                size="small"
                className="w-[100px] text-xs leading-6"
                type="primary"
                disabled={disableButton || loading || searchLoading}
              >
                <SearchOutlined />
                Search
              </AntButton>
            </div>
          </Col>
          {/* Search Button */}
          <Col className="ml-2 sm:mb-2 md:mb-0" xs={8} sm={4} md={3} lg={2}>
            <div className="h-[15px] md:h-[4px]" />
            <div className="mt-2 sm:mt-4 ">
              <AntButton
                size="small"
                onClick={() => {
                  reset();
                  setOriginalScheduleList([]);
                }}
                className="w-[100px] text-xs  leading-6 bg-white border border-blue-300 text-blue-300"
                disabled={
                  disableReset || disableButton || loading || searchLoading
                }
              >
                Reset
              </AntButton>
            </div>
          </Col>
        </Row>
      </form>
    </div>
  );
};

export default HomeData;
