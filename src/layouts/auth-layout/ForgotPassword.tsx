import { requestWithoutJwt } from '@/api/request';
import { icSolverLogo2 } from '@/assets/images';
import { PrlButton } from '@/components';
import { PrlInput } from '@/components/form-fields';
import { SmallLoading } from '@/components/Loading';
import { accessibleOnClick } from '@/helpers/accesibleOnClick.helper';
import { toastError, toastSuccess } from '@/helpers/notification.helper';
import { ROUTES } from '@/routes/route';
import { FC, useCallback, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

export const ForgotPassword: FC = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<{ email: string }>();

  const onSubmit = useCallback(
    async (data) => {
      try {
        setLoading(true);
        const response: any = await requestWithoutJwt.post(
          `/auth/forgot-password/`,
          {
            email: data.email,
          },
        );
        toastSuccess(response.message);
        navigate(ROUTES.signIn);
        setLoading(false);
      } catch (err: any) {
        if (err.response) {
          Object.values(err.response.data)?.forEach((error) => {
            toastError(error[0] || 'Something went wrong.');
          });
        } else {
          toastError('Network error. Please try again later.');
        }
        setLoading(false);
      }
    },
    [navigate],
  );

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <div className="bg-white  border  shadow-2xl border-gray-300 rounded-lg w-full max-w-md p-6 sm:p-8">
        <div className="text-center mb-2">
          <img
            {...accessibleOnClick(() => navigate(ROUTES.allMail))} // Apply accessibility utility
            className="mx-auto w-24 sm:w-36 mb-2 cursor-pointer"
            src={icSolverLogo2}
            alt="Logo"
          />
          <p className="sm:text-[13px] text-left text-gray-500">
            Enter your email address to reset your password.
          </p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-2 ">
          <Controller
            name="email"
            control={control}
            defaultValue=""
            rules={{ required: 'Email is required' }} // Set validation rules here
            render={({ field }) => (
              <PrlInput
                {...field} // Properly pass Controller's field props
                labelClassName="text-xs"
                label="Email"
                hidetooltip
                placeholder="Enter your email"
                required
                className="mb-2 h-6"
                errorClassName="text-xs"
                error={errors.email}
              />
            )}
          />
          <div className="w-full flex justify-center">
            <PrlButton
              type="submit"
              className="w-[110px] bg-linkBlue hover:bg-blue-500 text-white py-2 px-1 rounded-md font-semibold text-sm"
            >
              Submit{loading && <SmallLoading color="border-white" />}
            </PrlButton>
          </div>
        </form>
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
      </div>
    </div>
  );
};

export default ForgotPassword;
