import {
  icCompanys,
  icEye,
  icEyeInvisible,
  icMailSvg,
  icSolverLogo2,
  icUserSvg,
} from '@/assets/images';
import '@/assets/styles/sign-up.scss';
import { PrlButton } from '@/components';
import { PrlInput, PrlSelect } from '@/components/form-fields';
import { SmallLoading } from '@/components/Loading';
import {
  countryOptions,
  operationalTypeOptions,
} from '@/constants/common.const';
import { accessibleOnClick } from '@/helpers/accesibleOnClick.helper';
import { toastError, toastSuccess } from '@/helpers/notification.helper';
import pdfUrl from '@/pages/auth/sss-terms_and_conditions.pdf';
import { signUp } from '@/store/auth/authAction';
import { useAppDispatch } from '@/store';
import { SignUpPayload } from '@/types/auth';
import { yupResolver } from '@hookform/resolvers/yup';
import { useCallback, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { ROUTES } from '@/routes/route';
import { encryptIv } from '@/helpers/hash-password.helper';

const SignUp = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);

  const defaultValues = useMemo(
    () => ({
      full_name: '',
      email: '',
      password: '',
      company_name: '',
      operational_type: '',
      country: '',
      agreeTerms: false,
    }),
    [],
  );

  const signUpValidateSchema = Yup.object().shape({
    full_name: Yup.string().required('Full Name is required'),
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),
    password: Yup.string()
      .required('Password is required')
      .min(8, 'Must be at least 8 characters')
      .matches(/[A-Z]/, 'Must include an uppercase letter')
      .matches(/[a-z]/, 'Must include a lowercase letter')
      .matches(/\d/, 'Must include a number')
      .matches(/[@$!%*?&#^+=~`<>{}()]/, 'Must include a special character'),
    company_name: Yup.string().required('Company Name is required'),
    operational_type: Yup.string().required('Operational Type is required'),
    country: Yup.string().required('Country is required'),
    agreeTerms: Yup.bool().oneOf(
      [true],
      'You must agree to the terms and conditions',
    ),
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: yupResolver(signUpValidateSchema),
  });

  const [passwordVisible, setPasswordVisible] = useState(false);

  const onSubmit = useCallback(
    async (data: SignUpPayload) => {
      setLoading(true);
      const {
        full_name,
        email,
        password,
        company_name,
        operational_type,
        country,
      } = data;
      dispatch(
        signUp({
          full_name: full_name,
          email: email,
          password: await encryptIv(password).then(
            (res) => `${res.ciphertext}[-]${res.iv}[-]${res.tag}`,
          ),
          company_name: company_name,
          operational_type: operational_type,
          country: country,
          onSuccess: (response: any) => {
            if (response.message) {
              toastSuccess(response.message);
            } else {
              console.error(response);
            }
            navigate(ROUTES.signIn);
            setLoading(false);
          },
          onError: (message: string) => {
            if (message) {
              toastError(message);
              setLoading(false);
              return;
            }
            const errors = Object.values(message).flat();
            toastError(errors[0] || 'Signup failed. Please try again.');
            setLoading(false);
          },
        }),
      );
    },
    [dispatch, navigate],
  );

  return (
    <div>
      <div className="bg-white border border-gray-300 shadow-2xl rounded-lg px-4 pb-4 mx-auto max-w-xs sm:max-w-xs md:max-w-sm lg:max-w-sm xl:max-w-sm">
        {/* Logo */}
        <div className="text-center">
          <img
            {...accessibleOnClick(() => {
              navigate(ROUTES.allMail);
            })}
            src={icSolverLogo2}
            alt="Logo"
            className="mx-auto cursor-pointer w-36"
          />
          <h1 className="text-base text-center m-0 p-0 font-bold text-gray-800">
            Create an Account
          </h1>
        </div>
        {/* Sign Up Form */}
        <form className="" onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name="full_name"
            control={control}
            render={({ field }) => (
              <PrlInput
                {...register('full_name')}
                label={'Full Name'}
                labelClassName="text-xs"
                placeholder="Enter Full name"
                required
                hidetooltip
                className="h-6"
                cssClassWrapper="mb-1"
                errorClassName="text-red-500"
                error={errors.full_name}
                suffix={
                  <img className="w-4 h-4" src={icUserSvg} alt="Full Name" />
                }
                {...field}
              />
            )}
          />
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <PrlInput
                {...register('email')}
                type="email"
                label={'Email'}
                placeholder="Enter Email"
                required
                hidetooltip
                labelClassName="text-xs"
                cssClassWrapper="mb-1"
                className="h-6"
                errorClassName="text-red-500"
                error={errors.email}
                suffix={
                  <img className="w-4 h-4" src={icMailSvg} alt="Full Name" />
                }
                {...field}
              />
            )}
          />
          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <PrlInput
                {...register('password')}
                type={passwordVisible ? 'text' : 'password'}
                label={'Password'}
                labelClassName="text-xs"
                placeholder="Enter Password"
                className="h-6"
                required
                cssClassWrapper="mb-1"
                errorClassName="text-red-500"
                hidetooltip
                error={errors.password}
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
                {...field}
              />
            )}
          />
          <Controller
            name="company_name"
            control={control}
            render={({ field }) => (
              <PrlInput
                {...register('company_name')}
                label={'Company Name'}
                labelClassName="text-xs"
                className="h-6"
                placeholder="Enter Company name"
                required
                hidetooltip
                cssClassWrapper="mb-1"
                errorClassName="text-red-500"
                error={errors.company_name}
                suffix={
                  <img className="w-4 h-4" src={icCompanys} alt="Company" />
                }
                {...field}
              />
            )}
          />
          <Controller
            name="operational_type"
            control={control}
            render={({ field }) => (
              <PrlSelect
                label="Operational Type"
                options={operationalTypeOptions}
                labelClassName="text-xs"
                placeholder="Select Operational Type"
                required
                cssClassWrapper="mb-1"
                errorClassName="text-red-500"
                error={errors.operational_type}
                {...field}
              />
            )}
          />
          <Controller
            name="country"
            control={control}
            render={({ field }) => (
              <PrlSelect
                label="Country"
                options={countryOptions}
                labelClassName="text-xs"
                placeholder="Select Country"
                required
                cssClassWrapper="mb-1"
                errorClassName="text-red-500"
                error={errors.country}
                {...field}
              />
            )}
          />
          <div>
            <Controller
              name="agreeTerms"
              control={control}
              render={({ field }) => (
                <div {...field} className="flex h-[11px] items-center">
                  {/* Custom Checkbox */}
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="agreeTerms"
                      {...register('agreeTerms')}
                      className="w-3 h-3 border-gray-300 rounded"
                    />
                  </div>

                  {/* Label with Links */}
                  <label
                    htmlFor="agreeTerms"
                    className="text-sm ml-1 text-gray-600 flex items-center space-x-1"
                  >
                    <span className="text-[11px]">I agree to</span>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href={pdfUrl}
                      className="hover:text-blue-600 font-semibold text-[10px] text-blue-400 transition-colors mx-2 inline-block"
                    >
                      Terms & Conditions
                    </a>
                    <span className="text-[10px]">and</span>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href={pdfUrl}
                      className="hover:text-blue-600 font-semibold text-[10px] text-blue-400 transition-colors mx-2 inline-block"
                    >
                      Privacy Policy
                    </a>
                  </label>
                </div>
              )}
            />
            {errors.agreeTerms && (
              <div className="text-[11px] mb-1 ml-1 text-red-500">
                {errors.agreeTerms.message}
              </div>
            )}
          </div>
          {/* Submit Button */}
          <div className="w-full flex justify-center items-center">
            <PrlButton
              type="submit"
              className="w-[130px] mt-2 px-6 bg-linkBlue hover:bg-blue-500 text-white text-xs font-semibold py-1.5"
            >
              <div className="flex justify-center items-center">
                Sign Up{loading && <SmallLoading color="border-white" />}
              </div>
            </PrlButton>
          </div>
        </form>
        {/* Footer Links */}
        <div className="flex justify-between mt-1 items-center">
          <div className="text-xs text-center text-gray-600">
            Already have an account?{' '}
            <button
              onClick={() => navigate(ROUTES.signIn)}
              className="text-linkBlue font-semibold hover:underline bg-transparent border-0 p-0 cursor-pointer"
            >
              Sign In
            </button>
          </div>{' '}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 h-8 w-screen text-[10px] text-center flex justify-center items-center bg-grey-100">
        © {new Date().getFullYear()} Solverminds Solutions & Technologies Pvt
        Ltd
      </div>
    </div>
  );
};

export default SignUp;
