import { icEye, icEyeInvisible, icSolverLogo2 } from '@/assets/images';
import '@/assets/styles/sign-up.scss';
import { PrlButton } from '@/components';
import { PrlInput } from '@/components/form-fields';
import { SmallLoading } from '@/components/Loading';
import { accessibleOnClick } from '@/helpers/accesibleOnClick.helper';
import { encryptIv } from '@/helpers/hash-password.helper';
import { toastError } from '@/helpers/notification.helper';
import { ROUTES } from '@/routes/route';
import { useAppDispatch } from '@/store';
import { Checkbox } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { signIn } from 'store/auth/authAction';

const SignIn = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  // Initialize form with react-hook-form
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm();

  // Load stored credentials if "Remember Me" was selected
  useEffect(() => {
    const storedEmail = localStorage.getItem('storedEmail');
    const storedPassword = localStorage.getItem('rememberedPassword');
    const rememberMe = localStorage.getItem('rememberMe') === 'true';

    if (storedEmail && storedPassword && rememberMe) {
      setValue('Email', storedEmail);
      setValue('Password', storedPassword);
      setValue('rememberMe', rememberMe);
    }
  }, [setValue]);

  // Handle form submission
  const onSubmit = useCallback(
    async (data) => {
      const { rememberMe, Email, Password } = data;
      if (rememberMe) {
        localStorage.setItem('storedEmail', Email);
        localStorage.setItem('rememberedPassword', Password);
        localStorage.setItem('rememberMe', 'true');
      } else {
        localStorage.removeItem('storedEmail');
        localStorage.removeItem('rememberedPassword');
        localStorage.removeItem('rememberMe');
      }
      setLoading(true);
      dispatch(
        signIn({
          email: Email,
          password: await encryptIv(Password).then(
            (res) => `${res.ciphertext}[-]${res.iv}[-]${res.tag}`,
          ),
          onSuccess: () => {
            const intendedDestination = localStorage.getItem(
              'intendedDestination',
            );
            if (intendedDestination) {
              localStorage.removeItem('intendedDestination');
              navigate(intendedDestination);
            } else {
              navigate(ROUTES.allMail);
            }
            setLoading(false);
          },
          onError: (message: string) => {
            toastError(message);
            setLoading(false);
          },
        }),
      );
    },
    [dispatch, navigate],
  );

  return (
    <div className="w-full">
      <div className="bg-white border border-gray-300 shadow-2xl rounded-lg max-w-sm mx-auto p-5">
        {/* Logo */}
        <div className="text-center mb-4">
          <img
            {...accessibleOnClick(() => {
              navigate(ROUTES.allMail);
            })}
            src={icSolverLogo2}
            alt="Logo"
            className="mx-auto cursor-pointer w-36 mb-2"
          />
          <h1 className="text-lg font-bold m-0 p-0 text-left text-gray-800">
            Welcome to SSS!
          </h1>
          <p className="text-xs text-left text-gray-500">
            Sign in to access schedules and manage your preferences
          </p>
        </div>

        {/* Sign In Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Email Input */}
          <Controller
            name="Email"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <PrlInput
                {...register('Email', {
                  required: 'Email is required',
                })}
                label="Email"
                placeholder="Enter your email"
                required
                hidetooltip
                labelClassName="text-xs"
                className=""
                cssClassWrapper="mb-1"
                errorClassName="text-xs text-red-500"
                error={errors.Email}
                {...field}
              />
            )}
          />

          {/* Password Input */}
          <Controller
            name="Password"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <PrlInput
                {...register('Password', { required: 'Password is required' })}
                type={passwordVisible ? 'text' : 'password'}
                label="Password"
                placeholder="Enter your password"
                required
                labelClassName="text-xs"
                hidetooltip
                className=""
                cssClassWrapper="mb-1"
                suffix={
                  <button
                    type="button"
                    onClick={() => setPasswordVisible((prev) => !prev)}
                    className="p-0"
                  >
                    <img
                      src={passwordVisible ? icEye : icEyeInvisible}
                      alt="Toggle password visibility"
                      className="w-4 h-4"
                    />
                  </button>
                }
                errorClassName="text-xs text-red-500"
                error={errors.Password}
                {...field}
              />
            )}
          />

          <div className="flex justify-between items-center mb-4">
            <Controller
              name="rememberMe"
              control={control}
              defaultValue={false}
              render={({ field }) => (
                <Checkbox
                  onChange={field.onChange}
                  checked={field.value}
                  className="text-xs text-gray-600"
                >
                  Remember Me
                </Checkbox>
              )}
            />
            <button
              type="button"
              onClick={() => navigate(ROUTES.forgotPassword)}
              className="text-xs text-linkBlue hover:underline bg-transparent border-0 p-0 cursor-pointer"
            >
              Forgot Password?
            </button>
          </div>

          {/* Sign In Button */}
          <div className="mb-1 w-full flex justify-center items-center">
            <PrlButton
              type="submit"
              className="w-[120px] px-6 bg-linkBlue hover:bg-blue-500 text-white text-sm font-semibold"
            >
              <div className="flex justify-center items-center">
                Log In{loading && <SmallLoading color="border-white" />}
              </div>
            </PrlButton>
          </div>
          <div className="text-center text-sm text-gray-600">
            New to our platform?{' '}
            <button
              onClick={(e) => {
                e.preventDefault(); // Optional, since buttons don't have default navigation behavior
                navigate(ROUTES.signUp);
              }}
              className="text-linkBlue font-semibold hover:underline bg-transparent border-0 p-0 cursor-pointer"
            >
              Create an account
            </button>
          </div>
        </form>
      </div>
      <div className="absolute bottom-0 left-0 h-8 w-screen text-[10px] text-center flex justify-center items-center bg-grey-100">
        © {new Date().getFullYear()} Solverminds Solutions & Technologies Pvt
        Ltd
      </div>
    </div>
  );
};

export default SignIn;
