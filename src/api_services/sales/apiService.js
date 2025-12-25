import axios from "axios";
import { ADMIN_ENDPOINTS } from "./apiConfig";
import { data } from "react-router-dom";
// Toaster 

// Fetch the API base URL from the .env file
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

const isAuthRequest = (url) => {
  return url.includes("/login") || url.includes("/register")
};


const handleApiCall = async (method, url, data = null, headers = {}) => {
  try {
    const response = await api({ method, url, data, headers });
    return response; // Return response for further handling
  } catch (error) {

     const errorObj = {
      status: 'error',
      data : error.response?.data || null,
      error: error.response?.data?.error,
      message: error.response?.data?.message || error.message,
      statusCode: error.response?.status || 500
    };
    const currentPath = window.location.pathname;

  const safePaths = new Set([
  "/",
  "/login",
  "/register",
  "/enrollment/terms-conditions",
  "/forgot-password",
  "/login-with-otp",
  "/login-with-otp/otp",
  "/terms-condition",
  "/confirm-account",
  "/login/customer_support",
  "/confirm-account",
  "/enquiry-support"
]);

const isSafePath = (path) => {
  return safePaths.has(path) || path.startsWith("/upload/");
};

const path = window.location.pathname;

if (error.response?.data?.forceLogout && !isSafePath(path)) {
  window.location.href = "/login";
}

    if (error.response) {
      return error.response; // Return error response for handling in updateAdminApi
    } else if (error.request) {
      return { status: "error", message: "No response from the server" };
    } else {
      return { status: "error", message: error.message };
    }
  }
};

export const registerAdminApi = async (adminData) => {
  const { method, url } = ADMIN_ENDPOINTS.REGISTER_ADMIN;
 
  try {
    const response = await handleApiCall(method, url, adminData);
    
    if (response.data.statusCode === 201) {
      // Return success result
      return response
    } else if (response.data.statusCode === 401) {
      // Return error result for 401
      return response
    } else {
      // Return error result for other status codes
      return response
    }
  } catch (error) {
    // Return error result for catch block
    console.error("Registration API Error:", error);
    return error
  }
};


export const login_user = async (data) => {
  const { method, url } = ADMIN_ENDPOINTS.USER_LOGIN;
  return await handleApiCall(method, url, data)

}


export const check_current_user = async (data) => {
  const { method, url } = ADMIN_ENDPOINTS.GET_CURRENT_USER;
  return await handleApiCall(method, url, data)

}



export const confirm_register_api = async (data) => {
  const { method, url } = ADMIN_ENDPOINTS.CONFIRM_REGISTER;
  return await handleApiCall(method, url, data)

}


export const resend_confirmation_api= async (data) => {
  const { method, url } = ADMIN_ENDPOINTS.RESEND_CONFIRMATION;
  return await handleApiCall(method, url, data)

}

export const user_login_api = async (data) => {
  const { method, url } = ADMIN_ENDPOINTS.USER_LOGIN;
  return await handleApiCall(method, url, data)

} 

export const login_with_mobile_otp = async (data) => {
  const { method, url } = ADMIN_ENDPOINTS.LOGIN_WITH_OTP;
  return await handleApiCall(method, url, data)

}


export const mou_list_api = async (data) => {
  const { method, url } = ADMIN_ENDPOINTS.MOU_LIST;
  return await handleApiCall(method, url, data)

}

export const add_mou_form = async (data) => {
  const { method, url } = ADMIN_ENDPOINTS.ADD_MOU;
  return await handleApiCall(method, url, data);
}


export const view_pdf_form = async (data) => {
  const { method, url } = ADMIN_ENDPOINTS.VIEW_PDF_MOU;
  return await handleApiCall(method, url, data);
}

export const LogoutApi = async () => {
  const { method, url } = ADMIN_ENDPOINTS.GET_LOGOUT;

  return await handleApiCall(method, url);
};



export const forgot_password_otp_send = async (data) => {
  const { method, url } = ADMIN_ENDPOINTS.FORGOT_PASSWORD_SEND_OTP;

  return await handleApiCall(method, url,data);
};


export const forgot_password_otp_verify = async (data) => {
  const { method, url } = ADMIN_ENDPOINTS.FORGOT_PASSWORD_VERIFY_OTP;

  return await handleApiCall(method, url,data);
};

export const login_with_mobile_verify = async (data) => {
  const { method, url } = ADMIN_ENDPOINTS.VERIFY_OTP_LOGIN;
  return await handleApiCall(method, url, data);
}


export const login_with_mobile = async (data) => {
  const { method, url } = ADMIN_ENDPOINTS.LOGIN_WITH_OTP;
  return await handleApiCall(method, url, data);
}


export const update_pic = async (data) => {
  const { method, url } = ADMIN_ENDPOINTS.PROFILE_IMG_UPDATE;
  return await handleApiCall(method, url, data);
}

export const get_vendors = async (data) => {
  const { method, url } = ADMIN_ENDPOINTS.GET_ADDED_VENDORS;
  const { month , year } = data;
  let fullUrl = url;
  if(month || year ){
    fullUrl = `${url}?month=${month}&year=${year}`;
  }
  
  return await handleApiCall(method, fullUrl);
}

export const get_dashboard_widgets = async () => {
  const { method, url } = ADMIN_ENDPOINTS.DASHBOARD_WIDGETS;
  return await handleApiCall(method, url);
}

export const preview_Mou_pdf = async () => {
  const { method, url } = ADMIN_ENDPOINTS.PREVIEW_MOU_PDF;
  return await handleApiCall(method, url);
}