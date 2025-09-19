import { requestWithoutJwt } from '@/api/request';
import { icSolverLogo2 } from '@/assets/images';
import { toastError, toastSuccess } from '@/helpers/notification.helper';
import { ROUTES } from '@/routes/route';
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const VerifyEmail = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false); // Track loading state

  // Extract `uid` and `token` from the URL query parameters
  const queryParams = new URLSearchParams(window.location.search);
  const uid = queryParams.get('uid');
  const token = queryParams.get('token');

  // Verification function
  const verify = useCallback(async () => {
    if (!uid || !token) {
      toastError('Invalid verification link.');
      return;
    }

    setLoading(true); // Set loading state to true
    try {
      // Send the POST request to the Django API
      const response: any = await requestWithoutJwt.post(
        '/auth/verify-email/',
        {
          uid,
          token,
        },
      );

      // If successful, show the success message
      toastSuccess(
        response?.message || 'Email verified successfully. Please sign in.',
      );
      navigate(ROUTES.signIn);
    } catch (err: any) {
      // Handle errors, e.g., invalid token, expired token, or network issues
      if (err?.response) {
        toastError(
          err?.response?.data?.message ||
            'Email verification failed. Please try again.',
        );
      } else {
        toastError('Network error. Please try again later.');
      }
    } finally {
      setLoading(false); // Reset loading state
      navigate(ROUTES.signIn);
    }
  }, [uid, token, navigate]);

  // Trigger verification on component mount
  useEffect(() => {
    verify();
  }, [verify]);

  return (
    <div className="bg-white border border-gray-300 shadow-lg rounded-lg max-w-sm mx-auto p-8 mt-16">
      {/* Logo */}
      <div className="text-center mb-4">
        <img src={icSolverLogo2} alt="Logo" className="mx-auto w-36 mb-2" />
        <h1 className="text-lg ml-4 font-bold text-gray-800">
          Verifying Email
        </h1>
        <p className="text-gray-600">
          {loading
            ? 'Please wait while we verify your email...'
            : 'Processing your request...'}
        </p>
      </div>

      {/* Loading Spinner */}
      {loading && (
        <div className="flex justify-center mt-6">
          <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
};

export default VerifyEmail;
