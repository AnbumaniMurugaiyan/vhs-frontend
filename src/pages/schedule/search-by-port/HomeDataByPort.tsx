/* eslint-disable react-hooks/exhaustive-deps */
import { PrlSelect } from '@/components/form-fields';
import {
  currentDate,
  getDisabledDate,
  sortByTransitTime,
} from '@/constants/common.const';
import { toastError } from '@/helpers/notification.helper';
import useEffectOnce from '@/hocs/useEffectOnce';
import { CaretDownOutlined, SearchOutlined } from '@ant-design/icons';
import { yupResolver } from '@hookform/resolvers/yup';
import { Col, DatePicker, Row } from 'antd';
import dayjs from 'dayjs';
import { useCallback, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
import AntButton from '@/components/AntButton';
import ErrorMessage from '@/components/ErrorMessage';
import * as yup from 'yup';
import { requestWithJwt } from '@/api/request';
import { useAppSelector } from '@/store';
import { useNameOptions } from '@/hooks/useNameOptions';

// Removed antd Select; using PrlSelect instead

const HomeDataByPort = ({
  setSearchLoading,
  loading,
  searchLoading,
  setLoading,
  setOriginalScheduleList,
  setIsApiCalled,
  tabName,
}) => {
  const isTabNameVessel = tabName === 'vessel';

  const defaultValues = {
    name: '',
    frequency: isTabNameVessel ? '4_weeks' : '2_weeks',
    departBy: currentDate,
  };

  // Validation schema using Yup
  const schema = yup.object().shape({
    name: yup
      .string()
      .required(`${isTabNameVessel ? 'Vessel' : 'Port'} Name is required.`),
    frequency: yup.string(),
    departBy: yup.date(),
  });

  const {
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver<any>(schema),
    defaultValues,
  });

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const [disableReset, setDisableReset] = useState(false);
  // Parse the query parameters into an object
  const paramData = Object.fromEntries(queryParams.entries());

  const isAuthenticated = useAppSelector((state) => !!state?.auth?.user?.token);
  const endpoint = isTabNameVessel ? 'vessel-dropdown' : 'from-port-dropdown';
  const { data: nameOptions } = useNameOptions(endpoint, isAuthenticated);

  const setDate: any = (date) => dayjs(date);

  useEffectOnce(() => {
    if (Object.keys(paramData).length > 0) {
      try {
        const arrivalData = paramData?.eta;
        const departureData = paramData?.etd;

        setValue('name', paramData?.portName || '');
        setValue(
          'frequency',
          paramData?.frequency || isTabNameVessel ? '4_weeks' : '2_weeks',
        );

        if (arrivalData) {
          setValue('arriveBy', setDate(arrivalData));
        }

        if (departureData) {
          setValue('departBy', setDate(departureData));
        }
      } catch (error) {
        console.error('Error processing query params:', error);
      }
    }
  });

  useEffect(() => {
    const name = watch('name');
    const frequency = watch('frequency');
    const departBy = watch('departBy');
    const currentDate = dayjs();

    if (
      name === '' &&
      ((isTabNameVessel && frequency === '4_weeks') ||
        (!isTabNameVessel && frequency === '2_weeks')) &&
      dayjs(departBy).isSame(currentDate, 'day') // Compare only the date part
    ) {
      setDisableReset(true);
    } else {
      setDisableReset(false);
    }
  }, [watch('name'), watch('frequency'), watch('departBy')]);

  const selectedName = watch('name');
  const selectedFrequency = watch('frequency');
  const selectedDepartBy = watch('departBy');
  const isVessel = isTabNameVessel ? 'vessel' : 'port';
  const isValidDetails = selectedName && selectedFrequency && selectedDepartBy;

  const fetchDetails = useCallback(async () => {
    if (isValidDetails) {
      try {
        setSearchLoading(true);
        const port_code = selectedName || '';
        const vessel_code = selectedName || '';
        const frequency = selectedFrequency?.split('_')[0] || 1;
        const departure_date = dayjs(selectedDepartBy || new Date()).format(
          'YYYY-MM-DD',
        );
        let queryParams: any;
        if (isTabNameVessel) {
          queryParams = new URLSearchParams({
            vessel_code,
            frequency,
            departure_date,
          }).toString();
        } else {
          queryParams = new URLSearchParams({
            port_code,
            frequency,
            departure_date,
          }).toString();
        }
        const result = await requestWithJwt.get(
          `/auth/api/${isVessel}-schedule/?${queryParams}`,
        );

        const sortedRecords = sortByTransitTime(result || []);
        const filteredRecords = sortedRecords?.filter(
          (item) => item?.Total_Transit_Days > 0,
        );
        setOriginalScheduleList(filteredRecords);
      } catch (error) {
        console.error('Error fetching routes:', { error });
        setOriginalScheduleList([]);
        toastError(`The server is busy. Please try again.`);
      } finally {
        setIsApiCalled(true);
        setSearchLoading(false);
      }
    }
  }, [selectedName]);

  useEffect(() => {
    fetchDetails();
  }, [selectedName, fetchDetails]);

  const onSubmit = useCallback(
    async (data: any) => {
      try {
        setSearchLoading(true);

        const port_code = data.name || '';
        const vessel_code = data.name || '';
        if (!port_code) {
          toastError(
            `Please provide ${isTabNameVessel ? 'vessel' : 'port'} name`,
          );
          setSearchLoading(false);
          return;
        }

        const frequency = data.frequency?.split('_')[0] || 1;
        const departure_date = dayjs(data.departBy || new Date()).format(
          'YYYY-MM-DD',
        );
        let queryParams: any;
        if (isTabNameVessel) {
          queryParams = new URLSearchParams({
            vessel_code,
            frequency,
            departure_date,
          }).toString();
        } else {
          queryParams = new URLSearchParams({
            port_code,
            frequency,
            departure_date,
          }).toString();
        }

        const result = await requestWithJwt.get(
          `/auth/api/${
            isTabNameVessel ? 'vessel' : 'port'
          }-schedule/?${queryParams}`,
          {
            method: 'GET',
          },
        );

        const sortedRecords = sortByTransitTime(result || []);
        const filteredRecords = sortedRecords?.filter(
          (item) => item?.Total_Transit_Days > 0,
        );
        setOriginalScheduleList(filteredRecords);
      } catch (error) {
        console.error('Error fetching routes:', { error });
        setOriginalScheduleList([]);
        toastError(`The server is busy. Please try again.`);
      } finally {
        setIsApiCalled(true);
        setSearchLoading(false);
      }
    },
    [
      setIsApiCalled,
      setOriginalScheduleList,
      setSearchLoading,
      isTabNameVessel,
    ],
  );

  return (
    <div className="bg-white border border-gray-200 px-2">
      <form onSubmit={handleSubmit(onSubmit)}>
        <Row gutter={[12, 0]} align={'middle'}>
          {/* Origin */}
          <Col xs={24} sm={10} md={4}>
            <label
              htmlFor="name"
              className="text-[#002E5B] font-bold text-[10px]"
            >
              {isTabNameVessel ? 'Vessel Name' : 'Origin Port'}
            </label>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <PrlSelect
                  {...field}
                  size="small"
                  className="w-full text-[10px]"
                  disabled={loading || searchLoading}
                  placeholder={
                    isTabNameVessel ? 'Select Vessel' : 'Select Port'
                  }
                  options={nameOptions}
                />
              )}
            />
            <ErrorMessage error={errors.name} />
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
                    { value: '3_weeks', label: '3 Weeks', disabled: !isTabNameVessel },
                    { value: '4_weeks', label: '4 Weeks', disabled: !isTabNameVessel },
                  ]}
                />
              )}
            />
          </Col>

          {/* Search Button */}
          <Col xs={8} sm={4} md={3} lg={2}>
            <div className="h-[5px]" />
            <div className="mt-4 sm:mt-4">
              <AntButton
                htmlType="submit"
                size="small"
                className="w-[100px] text-xs leading-6"
                type="primary"
                disabled={loading || searchLoading}
              >
                <SearchOutlined />
                Search
              </AntButton>
            </div>
          </Col>

          {/* Reset Button */}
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
                disabled={disableReset || loading || searchLoading}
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

export default HomeDataByPort;
