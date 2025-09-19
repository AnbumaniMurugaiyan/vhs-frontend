import { createSlice } from '@reduxjs/toolkit';
import {
  createTemplateAction,
  deleteTemplateAction,
  fetchDetailTemplateAction,
  updateTemplateAction,
} from './aggridTemplateAction';

interface InitialStateProps {
  firstGridTemplateDetail: any;
  gridTemplates: any;
}

const initialState: InitialStateProps = {
  firstGridTemplateDetail: null,
  gridTemplates: null,
};

const agGridTemplateSlice = createSlice({
  name: 'agGridTempalte',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    //get detail template
    builder.addCase(fetchDetailTemplateAction.pending, (state) => {
      return {
        ...state,
      };
    });
    builder.addCase(
      fetchDetailTemplateAction.fulfilled,
      (state, { payload }) => {
        payload?.onSuccess?.();
        return { ...state };
      },
    );
    builder.addCase(fetchDetailTemplateAction.rejected, (state) => {
      return {
        ...state,
      };
    });

    //create template
    builder.addCase(createTemplateAction.pending, (state) => {
      return {
        ...state,
      };
    });
    builder.addCase(createTemplateAction.fulfilled, (state, { payload }) => {
      payload.onSuccess?.();
      return {
        ...state,
      };
    });
    builder.addCase(createTemplateAction.rejected, (state) => {
      return {
        ...state,
      };
    });

    //update template
    builder.addCase(updateTemplateAction.pending, (state) => {
      return {
        ...state,
      };
    });
    builder.addCase(updateTemplateAction.fulfilled, (state, { payload }) => {
      payload.onSuccess?.();
      return {
        ...state,
      };
    });
    builder.addCase(updateTemplateAction.rejected, (state) => {
      return {
        ...state,
      };
    });

    //delete template
    builder.addCase(deleteTemplateAction.pending, (state) => {
      return {
        ...state,
      };
    });
    builder.addCase(deleteTemplateAction.fulfilled, (state, { payload }) => {
      payload.onSuccess?.();
      return {
        ...state,
      };
    });
    builder.addCase(deleteTemplateAction.rejected, (state) => {
      return {
        ...state,
      };
    });
  },
});

const vendorCatalogReducer = agGridTemplateSlice.reducer;
export default vendorCatalogReducer;
