import { toastError } from '@/helpers/notification.helper';
import { WithCallback } from '@/types/common';
import { AgGridPayload } from '@/types/grid';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { agGridAPI } from './grid';

export const fetchListTemplateAction = createAsyncThunk(
  'aggrid-template/fetchListTemplate',
  async (params: { content: string }) => {
    try {
      return await agGridAPI.getListTemplateByModule(params);
    } catch (error) {
      toastError(error);
    }
  },
);

export const fetchDetailTemplateAction = createAsyncThunk(
  'aggrid-template/fetchDetailTemplate',
  async (
    params: WithCallback<{ id: string; test?: string }>,
    { fulfillWithValue, rejectWithValue },
  ) => {
    const { onSuccess, onError, ...data } = params;

    try {
      const response = await agGridAPI.getDetailTemplate(data.id);
      return fulfillWithValue({
        onSuccess: () => onSuccess(response),
      });
    } catch (error) {
      onError?.(error);
      return rejectWithValue(true);
    }
  },
);
export const createTemplateAction = createAsyncThunk(
  'aggrid-template/createTemplate',
  async (
    params: WithCallback<AgGridPayload>,
    { fulfillWithValue, rejectWithValue },
  ) => {
    const { onSuccess, ...data } = params;
    try {
      const { message } = await agGridAPI.createTemplate(data);
      return fulfillWithValue({
        onSuccess: () => {
          onSuccess(message);
        },
      });
    } catch (error) {
      toastError(error);
      return rejectWithValue(true);
    }
  },
);
export const updateTemplateAction = createAsyncThunk(
  'aggrid-template/updateTemplate',
  async (
    params: WithCallback<{ id: string; data: AgGridPayload }>,
    { fulfillWithValue, rejectWithValue },
  ) => {
    const { onSuccess, onError, ...data } = params;
    try {
      const { message } = await agGridAPI.updateTemplate(data);
      return fulfillWithValue({
        onSuccess: () => onSuccess(message),
      });
    } catch (error) {
      onError?.(error?.message);
      return rejectWithValue(true);
    }
  },
);
export const deleteTemplateAction = createAsyncThunk(
  'aggrid-template/deleteTemplate',
  async (
    parmas: WithCallback<string[]>,
    { fulfillWithValue, rejectWithValue },
  ) => {
    const { onError, onSuccess, ...ids } = parmas;
    const listIds = Object.values(ids);
    try {
      const { message } = await agGridAPI.deleteTemplate(listIds);
      return fulfillWithValue({
        onSuccess: () => onSuccess(message),
      });
    } catch (error) {
      onError?.(error?.message);
      return rejectWithValue(true);
    }
  },
);
