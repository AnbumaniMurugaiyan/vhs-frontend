import { StorageKey } from '@/constants/common.const';
import { toastError } from '@/helpers/notification.helper';
import { store } from '@/store';
import { signOut } from '@/store/auth/authSlice';
import axios, { AxiosError, AxiosRequestHeaders } from 'axios';

type ErrorResponse = {
  statusCode: number;
  message: string;
};

let expires: any;

/**
 * Function to clear authentication tokens
 */
const clearAuthTokens = () => {
  localStorage.removeItem(StorageKey.ACCESS_TOKEN);
  localStorage.removeItem('persist:root');
  window.location.reload();
};

/**
 * Authenticated Request Interceptors config
 */
export const requestWithJwt = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 60000,
  withCredentials: false,
});

requestWithJwt.interceptors.request.use(
  (config) => {
    try {
      const accessToken = localStorage.getItem(StorageKey.ACCESS_TOKEN);

      // Clear any previous timeout
      if (expires) clearTimeout(expires);

      // Set timeout for token expiration
      expires = setTimeout(clearAuthTokens, 3600 * 1000); // 1 hour

      // Add Authorization header
      return {
        ...config,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken || ''}`,
          ...config.headers,
        } as AxiosRequestHeaders,
      };
    } catch (err) {
      toastError('Error in Server');
      console.error('Error in request interceptor:', err);
      return Promise.reject(new Error('Request Interceptor Error')); // Ensure proper rejection
    }
  },
  (error) => {
    console.error('Error during request:', error);
    return Promise.reject(new Error('Request Failed')); // Ensure proper rejection
  },
);

requestWithJwt.interceptors.response.use(
  (response) => response.data,
  (error: AxiosError<ErrorResponse>) => {
    try {
      if (!error.response?.data) {
        return Promise.reject(new Error('Server error'));
      }

      if (
        error.response.status === 401 ||
        error.response.data.statusCode === 401
      ) {
        toastError('Your session has expired. Please log in again.');
        store.dispatch(signOut());
      }

      return Promise.reject(
        new Error(
          JSON.stringify({
            ...error.response?.data,
          }),
        ),
      );
    } catch (err) {
      console.error('Error in response error handling:', err);
      return Promise.reject(new Error('Response Handling Error'));
    }
  },
);

/**
 * Authenticated Request Interceptors config with full response
 */
export const requestWithJwtAndHeaderRes = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 12000,
  withCredentials: false,
});

requestWithJwtAndHeaderRes.interceptors.request.use(
  (config) => {
    try {
      const accessToken = localStorage.getItem(StorageKey.ACCESS_TOKEN);

      if (expires) clearTimeout(expires);

      expires = setTimeout(clearAuthTokens, 3600 * 1000);

      return {
        ...config,
        headers: {
          Authorization: `Bearer ${accessToken || ''}`,
          ...config.headers,
        } as AxiosRequestHeaders,
      };
    } catch (err) {
      console.error('Error in request interceptor:', err);
      return Promise.reject(new Error('Request Interceptor Error'));
    }
  },
  (error) => {
    console.error('Error during request:', error);
    return Promise.reject(new Error('Request Failed'));
  },
);

requestWithJwtAndHeaderRes.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ErrorResponse>) => {
    try {
      if (!error.response?.data) {
        return Promise.reject(new Error('Server error'));
      }

      if (
        error.response.status === 401 ||
        error.response.data.statusCode === 401
      ) {
        store.dispatch(signOut());
      }

      return Promise.reject(
        new Error(
          JSON.stringify({
            ...error.response?.data,
          }),
        ),
      );
    } catch (err) {
      console.error('Error in response error handling:', err);
      return Promise.reject(new Error('Response Handling Error'));
    }
  },
);

/**
 * Request Without JWT
 */
export const requestWithoutJwt = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 12000,
  withCredentials: false,
});

requestWithoutJwt.interceptors.response.use(
  (response) => response.data,
  (error: AxiosError<ErrorResponse>) => {
    try {
      if (!error.response?.data) {
        return Promise.reject(new Error('Server error'));
      }

      const errorData: any = error.response?.data;

      // Check for a specific error message or fallback to a default
      const errorMessage =
        errorData?.message?.email ||
        errorData?.email ||
        errorData?.message ||
        null;

      return Promise.reject(new Error(errorMessage));
    } catch (err) {
      console.error('Error in response error handling:', err);
      return Promise.reject(new Error('Response Handling Error'));
    }
  },
);
