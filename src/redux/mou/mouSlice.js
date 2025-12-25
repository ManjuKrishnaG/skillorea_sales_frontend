import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { add_mou_form, get_dashboard_widgets, get_vendors, mou_list_api, preview_Mou_pdf, view_pdf_form } from "../../api_services/sales/apiService";


// Async thunk to call the API
export const fetchMouList = createAsyncThunk(
  "mou/fetchMouList",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await mou_list_api(payload);
      return response.data; // assuming `data` contains the whole response
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const vendor_mou_new_form = createAsyncThunk(
  "vendor/mou/add", // ✅ Give a proper action name
  async (data, { rejectWithValue }) => {
    try {
      const response = await add_mou_form(data);      
      return response;
    } catch (error) {
      console.log(error,"response")
      return rejectWithValue({ message: error?.message || "Something went wrong" });
    }
  }
);

export const vendor_mou_view_pdf = createAsyncThunk(
  "vendor/mou", // ✅ Give a proper action name
  async (data, { rejectWithValue }) => {
    try {
      const response = await view_pdf_form(data);      
      return response;
    } catch (error) {
      console.log(error,"response")
      return rejectWithValue({ message: error?.message || "Something went wrong" });
    }
  }
);


export const vendors_added = createAsyncThunk(
  "vendor/mou/added", // ✅ Give a proper action name
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_vendors(data);      
      return response.data;
    } catch (error) {
      return rejectWithValue({ message: error?.message || "Something went wrong" });
    }
  }
);

export const dashboard_widgets = createAsyncThunk(
  "vendor/mou/dashoard", // ✅ Give a proper action name
  async (_, { rejectWithValue }) => {
    try {
      const response = await get_dashboard_widgets();      
      return response.data;
    } catch (error) {
      console.log(error,"response")
      return rejectWithValue({ message: error?.message || "Something went wrong" });
    }
  }
);


export const mou_pdf_preview = createAsyncThunk(
  "vendor/mou/pdf/prevew", // ✅ Give a proper action name
  async (_, { rejectWithValue }) => {
    try {
      const response = await preview_Mou_pdf();      
      return response.data;
    } catch (error) {
      console.log(error,"response")
      return rejectWithValue({ message: error?.message || "Something went wrong" });
    }
  }
);







const mouSlice = createSlice({
  name: "mou",
  initialState: {
    list: [],
    pagination: {},
    loading: false,
    error: null,
    dashboard_widgets_data: {},
    mouList : [],
    graph_data : [],
    graph_data_loading : true,
    previewPDFLoading  : false,
    previewPDF : null,
    add_form_loading : false
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMouList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMouList.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.data;
        state.mouList = action.payload?.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchMouList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      })
      .addCase(dashboard_widgets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(dashboard_widgets.fulfilled, (state, action) => {
        state.loading = false;
        state.dashboard_widgets_data = action.payload?.data;
      })
      .addCase(dashboard_widgets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      })
      .addCase(vendors_added.pending, (state) => {
        state.error = null;
        state.graph_data_loading = true
      })
      .addCase(vendors_added.fulfilled, (state, action) => {
        state.graph_data_loading = false
        state.graph_data = action.payload?.data?.registeredVendors || [];
      })
      .addCase(vendors_added.rejected, (state, action) => {
        state.error = action.payload || "Something went wrong";
        state.graph_data_loading = false
      })
      .addCase(mou_pdf_preview.pending, (state) => {
        state.error = null;
        state.previewPDFLoading = true
      })
      .addCase(mou_pdf_preview.fulfilled, (state, action) => {
        state.previewPDFLoading = false
        console.log("state.action", action.payload)
        state.previewPDF = action.payload?.data?.registeredVendors || [];
      })
      .addCase(mou_pdf_preview.rejected, (state, action) => {
        state.error = action.payload || "Something went wrong";
        state.previewPDFLoading = false
      })
      .addCase(vendor_mou_new_form.pending, (state) => {
        state.add_form_loading = true
      })
      .addCase(vendor_mou_new_form.fulfilled, (state, action) => {
        state.add_form_loading = false
      })
      .addCase(vendor_mou_new_form.rejected, (state, action) => {
        state.add_form_loading = false
      })


      
  },
});

export default mouSlice.reducer;
