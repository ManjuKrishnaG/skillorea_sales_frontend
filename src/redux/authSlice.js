// adminSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { confirm_register_api, login_user, login_with_mobile_otp, login_with_mobile_verify, registerAdminApi, resend_confirmation_api } from '../api_services/sales/apiService';


// Async thunk for admin registration
export const registerAdmin = createAsyncThunk(
  'admin/register',
  async (adminData, { rejectWithValue }) => {
    try {
      
      const response = await registerAdminApi(adminData);
      
      return response
    } catch (error) {
      console.error("Registration API Error:", error);
      
    
      if (error.response?.data) {
        return rejectWithValue(error.response.data);
      }
      return rejectWithValue({
        message: 'Something went wrong. Please try again.',
        statusCode: 500
      });
    }
  }
);


export const confirmRegisterThunk = createAsyncThunk(
  'register/confirm',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await confirm_register_api(formData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const resendConfirmationThunk = createAsyncThunk(
  'admin/resendConfirmation',
  async (data, { rejectWithValue }) => {
    try {
      const response = await resend_confirmation_api(data);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: 'Resend confirmation failed' }
      );
    }
  }
);
// export const loginUserThunk = createAsyncThunk(
//   'admin/login',
//   async (data, { rejectWithValue }) => {
//     try {
//       const response = await login_user(data);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: 'Login failed' }
//       );
//     }
//   } 
// );

export const loginWithMobileOtpThunk = createAsyncThunk(
  'auth/loginWithMobileOtp',
  async (data, { rejectWithValue }) => {
    try {
      const response = await login_with_mobile_otp(data);
      return response; // Assume it returns { message, username, session }
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || 'Something went wrong');
    }
  }
);

export const login_with_mobile_otp_verify = createAsyncThunk(
  'student/login_with_mobile_verify',
  async (data, { rejectWithValue }) => {
    try {
      const response = await login_with_mobile_verify(data);

      const { statusCode } = response.data;

      if (statusCode !== 201) {
        // Manually reject with backend-provided error info
        return rejectWithValue({
          message: response.data.message,
          statusCode: response.data.statusCode,
          data: response.data,
        });
      }

      return response;
    } catch (error) {
      return rejectWithValue({
        message: error.response?.data?.message || error.message,
        statusCode: error.response?.status || 500,
        data: error.response?.data,
      });
    }
  }
);









// Initial state
const initialState = {
  isLoading: false,
  isSuccess: false,
  isError: false,
  confirmData: null,
    confirmError: null,
  message: '',
  user: {
    _id: null,
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    cognito_sub: '',
    profile_img: '',
    emailVerified: false,
    mobileVerified: false,
    user_confirmation: false,
    status: null
  },
  error: null,
};


// Create slice
const adminSlice = createSlice({
  name: 'admin',
  initialState,
  extraReducers: (builder) => {
    builder
      // Register pending
      .addCase(registerAdmin.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = '';
        state.error = null;
      })
      // Register fulfilled
      .addCase(registerAdmin.fulfilled, (state, action) => {
  state.isLoading = false;
  state.isSuccess = true;
  state.isError = false;
  state.message = action.payload.message || 'Registration successful!';
  state.user = action.payload.userDetails;
})

      // Register rejected
      .addCase(registerAdmin.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload?.message || 'Registration failed. Please try again.';
        state.error = action.payload;
      }).addCase(confirmRegisterThunk.pending, (state) => {
        state.confirmLoading = true;
        state.confirmError = null;
      })
      .addCase(confirmRegisterThunk.fulfilled, (state, action) => {
        state.confirmLoading = false;
        state.confirmData = action.payload;
      })
      .addCase(confirmRegisterThunk.rejected, (state, action) => {
        state.confirmLoading = false;
        state.confirmError = action.payload;
      });
  },
});


export default adminSlice.reducer;