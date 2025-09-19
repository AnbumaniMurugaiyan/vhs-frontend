import authAPI from '@/api/auth';
import { StorageKey } from '@/constants/common.const';
import { SignInPayload, SignUpPayload } from '@/types/auth';
import { WithCallback } from '@/types/common';
import { createAsyncThunk } from '@reduxjs/toolkit';

export const signIn = createAsyncThunk(
  'auth/login',
  async (
    data: WithCallback<Omit<SignInPayload, 'rememberMe'>>,
    { fulfillWithValue, rejectWithValue },
  ) => {
    const { onSuccess, onError, ...signInPayload } = data;
    try {
      const data = await authAPI.signIn(signInPayload);
      return fulfillWithValue({
        data,
        onSuccess: () => onSuccess(data),
      });
    } catch (e) {
      console.log('e', e);

      onError(e);
      return rejectWithValue(true);
    }
  },
);

export const validateToken = createAsyncThunk(
  'auth/validateToken',
  async (
    data: {
      token: string;
      onSuccess?: () => void;
      onError?: (message: string) => void;
    },
    { fulfillWithValue, rejectWithValue },
  ) => {
    const { token, onSuccess, onError } = data;

    try {
      localStorage.setItem(StorageKey.ACCESS_TOKEN, token);
      return fulfillWithValue({
        data: { token },
        onSuccess,
      });
    } catch (error) {
      onError?.(error.message);
      return rejectWithValue(true);
    }
  },
);

export const signUp = createAsyncThunk(
  'auth/register',
  async (
    data: WithCallback<SignUpPayload>,
    { fulfillWithValue, rejectWithValue },
  ) => {
    const { onSuccess, onError, ...signUpPayload } = data;
    try {
      const response = await authAPI.signUp(signUpPayload);
      return fulfillWithValue({
        data: response,
        onSuccess: () => onSuccess(response),
      });
    } catch (e) {
      onError(e);
      return rejectWithValue(true);
    }
  },
);
