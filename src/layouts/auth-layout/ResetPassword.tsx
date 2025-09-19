import { requestWithoutJwt } from '@/api/request';
import { icEye, icEyeInvisible, icSolverLogo2 } from '@/assets/images';
import { PrlButton } from '@/components';
import { PrlInput } from '@/components/form-fields';
import { SmallLoading } from '@/components/Loading';
import { accessibleOnClick } from '@/helpers/accesibleOnClick.helper';
import { encryptIv } from '@/helpers/hash-password.helper';
import { toastError, toastSuccess } from '@/helpers/notification.helper';
import { ROUTES } from '@/routes/route';
import { yupResolver } from '@hookform/resolvers/yup';
import { useCallback, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import * as yup from 'yup';

const ResetPassword = () => {
  const navigate = useNavigate();
  // Initialize form with react-hook-form
  const [loading, setLoading] = useState(false);
  const queryParams = new URLSearchParams(location.search);
  // Parse the query parameters into an object
  const paramData = Object.fromEntries(queryParams.entries());

  const defaultValues = useMemo(() => {
    return {
      password: '',
      confirm_password: '',
    };
  }, []);

  const validateSchema = yup.object({
    password: yup
      .string()
      .required('Password is required')
      .min(8, 'Must be at least 8 characters')
      .matches(/[A-Z]/, 'Must include an uppercase letter')
      .matches(/[a-z]/, 'Must include a lowercase letter')
      .matches(/\d/, 'Must include a number')
      .matches(/[@$!%*?&#^+=~`<>{}()]/, 'Must include a special character'),
    confirm_password: yup
      .string()
      .oneOf([yup.ref('password'), null], 'Passwords must match')
      .required('Confirm password is required')
      .min(8, 'Must be at least 8 characters')
      .matches(/[A-Z]/, 'Must include an uppercase letter')
      .matches(/[a-z]/, 'Must include a lowercase letter')
      .matches(/\d/, 'Must include a number')
      .matches(/[@$!%*?&#^+=~`<>{}()]/, 'Must include a special character'),
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: yupResolver(validateSchema),
  });

  // Handle form submission
  const onSubmit = useCallback(
    async (data) => {
      const identifier = paramData.identifier;

      try {
        setLoading(true);
        // Send the POST request to the Django API
        const response: any = await requestWithoutJwt.post(
          `/auth/reset-password/`,
          {
            identifier,
            new_password: await encryptIv(data.password).then(
              (res) => `${res.ciphertext}[-]${res.iv}[-]${res.tag}`,
            ),
            confirm_password: await encryptIv(data.confirm_password).then(
              (res) => `${res.ciphertext}[-]${res.iv}[-]${res.tag}`,
            ),
          },
        );

        // If successful, show the success message
        toastSuccess(response.message);
        navigate(ROUTES.signIn);
        setLoading(false);
      } catch (err: any) {
        // Handle errors, e.g., invalid email or network issues
        if (err.response) {
          toastError(err.response.data.error || 'Something went wrong.');
        } else {
          toastError('Network error. Please try again later.');
        }
        setLoading(false);
      }
    },
    [navigate, paramData.identifier],
  );

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  return (
    <div className="bg-white border border-gray-300 shadow-lg rounded-lg max-w-sm mx-auto p-8">
      {/* Logo */}
      <div className="text-center mb-4">
        <img
          {...accessibleOnClick(() => navigate(ROUTES.allMail))} // Apply accessibility utility
          className="mx-auto w-24 sm:w-36 cursor-pointer"
          src={icSolverLogo2}
          alt="Logo"
        />
        <h1 className="text-sm font-bold m-0 p-0 text-center text-gray-800">
          Reset Password
        </h1>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <PrlInput
              {...register('password')}
              type={passwordVisible ? 'text' : 'password'}
              label={'New Password'}
              required
              placeholder={'Enter new password'}
              labelClassName="text-xs"
              cssClassWrapper="mb-2"
              errorClassName="text-xs text-red-500"
              autoComplete="new-password"
              hidetooltip
              error={errors.password}
              suffix={
                <button
                  type="button"
                  onClick={() => setPasswordVisible((prev) => !prev)}
                  className="p-0"
                >
                  <img
                    className="w-4 h-4"
                    src={passwordVisible ? icEye : icEyeInvisible}
                    alt="Toggle password visibility"
                  />
                </button>
              }
              {...field}
            />
          )}
        />

        <Controller
          name="confirm_password"
          control={control}
          render={({ field }) => (
            <PrlInput
              {...register('confirm_password')}
              type={confirmPasswordVisible ? 'text' : 'password'}
              label={'Confirm New Password'}
              required
              hidetooltip
              placeholder={'Confirm new password'}
              labelClassName="text-xs"
              cssClassWrapper="mb-2"
              errorClassName="text-xs text-red-500"
              error={errors.confirm_password}
              suffix={
                <button
                  type="button"
                  onClick={() => setConfirmPasswordVisible((prev) => !prev)}
                  className="p-0"
                >
                  <img
                    className="w-4 h-4"
                    src={confirmPasswordVisible ? icEye : icEyeInvisible}
                    alt="Toggle confirm password visibility"
                  />
                </button>
              }
              {...field}
            />
          )}
        />

        <div className="flex justify-center items-center mb-6">
          <PrlButton
            type="submit"
            className="w-[110px] bg-linkBlue hover:bg-blue-500 text-white py-2 px-1 rounded-md font-semibold text-sm"
          >
            <div className="flex justify-center items-center">
              Reset{loading && <SmallLoading color="border-white" />}
            </div>
          </PrlButton>
        </div>

        <div className="mt-3 text-center text-[11px] text-gray-600">
          <button
            onClick={(e) => {
              e.preventDefault(); // Optional, since buttons don’t have default navigation behavior
              navigate(ROUTES.signIn);
            }}
            className="text-linkBlue font-semibold hover:underline bg-transparent border-0 p-0 cursor-pointer"
          >
            Back to Login
          </button>
        </div>
      </form>
    </div>
  );
};

export default ResetPassword;
