import { StorageKey } from '@/constants/common.const';
import { AuthState } from '@/types/auth';
import { createSlice } from '@reduxjs/toolkit';
import { signIn, signUp, validateToken } from './authAction';

const initialState: AuthState = {
  status: 'idle',
  redirect: false,
  user: {
    token: null,
    userId: null,
    full_name: null,
    roleScope: 'user',
  },
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signOut: (state) => {
      state.status = 'idle';
      state.user = { ...initialState.user };
      localStorage.removeItem(StorageKey.ACCESS_TOKEN);
      localStorage.removeItem(StorageKey.REFRESH_TOKEN);
    },
    completeRedirect: (state) => {
      state.redirect = false;
    },
  },
  extraReducers: (builder) => {
    // sign in
    builder.addCase(signIn.pending, (state) => {
      state.status = 'pending';
    });
    builder.addCase(signIn.fulfilled, (state, { payload }) => {
      state.status = 'fulfilled';
      state.redirect = true;
      state.user = payload.data;
      localStorage.setItem(StorageKey.ACCESS_TOKEN, payload.data.token);
      localStorage.setItem(
        StorageKey.REFRESH_TOKEN,
        payload.data['refresh_token'],
      );
      payload.onSuccess?.();
    });

    builder.addCase(signIn.rejected, (state) => {
      state.status = 'rejected';
      state.user = { ...initialState.user };
    });
    builder.addCase(validateToken.fulfilled, (state, { payload }) => {
      state.status = 'fulfilled';
      state.user = {
        ...state.user,
        token: payload.data.token,
      };
      payload.onSuccess?.();
    });
    builder.addCase(validateToken.rejected, (state) => {
      state.status = 'rejected';
      state.user = { ...initialState.user };
    });
    builder.addCase(signUp.fulfilled, (state, { payload }) => {
      state.status = 'fulfilled';
      payload.onSuccess?.();
    });
    builder.addCase(signUp.rejected, (state) => {
      state.status = 'rejected';
    });
  },
});

export const { signOut, completeRedirect } = authSlice.actions;

export default authSlice.reducer;
