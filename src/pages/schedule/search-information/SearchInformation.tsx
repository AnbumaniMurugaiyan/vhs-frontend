import AntButton from '@/components/AntButton';
import ErrorMessage from '@/components/ErrorMessage';
import { PrlSelect } from '@/components/form-fields';
import { parseDMS } from '@/constants/common.const';
import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Row } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';
import PortDetail from '../port-details/PortDetail';
import { toastError } from '@/helpers/notification.helper';
import { requestWithJwt } from '@/api/request';
import { useAppSelector } from '@/store';
import { useNameOptions } from '@/hooks/useNameOptions';

const SearchInformation = () => {
  const [loading, setLoading] = useState(false);
  const [information, setInformation] = useState(null);

  const defaultValues = {
    name: '',
  };

  const schema = yup.object().shape({
    name: yup.string().required(`Port Name is required.`),
  });

  const {
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues,
  });

  const selectedName = watch('name'); // This should update dynamically
  const [disableReset, setDisableReset] = useState(true);

  const isAuthenticated = useAppSelector((state) => !!state?.auth?.user?.token);

  const { data: nameOptions } = useNameOptions(
    'from-port-dropdown',
    isAuthenticated,
  );

  useEffect(() => {
    setDisableReset(!selectedName);
  }, [selectedName]);

  const fetchInformation = useCallback(async () => {
    if (!selectedName) return; // Ensure selectedName is valid before fetching

    try {
      setLoading(true);
      const response: any = await requestWithJwt.get(
        `/auth/get-port-details/?port_code=${selectedName}`,
      );
      const data = response;

      const { latitude, longitude } = data;
      // If latitude and longitude exist in DMS format, convert them to decimal
      if (/[NSWE]/.test(latitude) && /[NSWE]/.test(longitude)) {
        data.decimal_Latitude = parseDMS(latitude);
        data.decimal_Longitude = parseDMS(longitude);
      } else {
        data.decimal_Latitude = latitude;
        data.decimal_Longitude = longitude;
      }
      setInformation(data);
    } catch (error) {
      setLoading(false);
      setInformation(null);
      toastError('Port information not available');
      console.error('Error fetching information:', error);
    } finally {
      setLoading(false);
    }
  }, [selectedName]); // Add selectedName as a dependency

  useEffect(() => {
    fetchInformation();
  }, [fetchInformation]); // Runs whenever selectedName changes

  return (
    <div>
      <div className="bg-white border border-gray-200 px-2">
        <form>
          <Row gutter={[12, 0]} align={'middle'}>
            <Col xs={24} sm={10} md={4}>
              <label
                htmlFor="name"
                className="text-[#002E5B] font-bold text-[10px]"
              >
                Port Name
              </label>
              <Controller
                name="name"
                control={control}
                render={({ field }) => (
                  <PrlSelect
                    {...field}
                    size="small"
                    className="w-full text-[10px]"
                    disabled={loading}
                    placeholder={'Select Port'}
                    options={nameOptions}
                  />
                )}
              />
              <ErrorMessage error={errors.name} />
            </Col>

            <Col className="ml-2 sm:mb-2 md:mb-0" xs={8} sm={4} md={3} lg={2}>
              <div className="h-[15px] md:h-[4px]" />
              <div className="mt-2 sm:mt-4">
                <AntButton
                  size="small"
                  onClick={() => {
                    reset();
                    setInformation(null);
                  }}
                  className="w-[100px] text-xs leading-6 bg-white border border-blue-300 text-blue-300"
                  disabled={disableReset || loading}
                >
                  Reset
                </AntButton>
              </div>
            </Col>
          </Row>
        </form>
        <div>
          {information && <PortDetail portInformation={information} portInfo />}
        </div>
      </div>
    </div>
  );
};

export default SearchInformation;
