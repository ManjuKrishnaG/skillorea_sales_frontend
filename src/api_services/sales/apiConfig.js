export const ADMIN_ENDPOINTS = {

  REGISTER_ADMIN: {
    url: '/auth/register',
    method: 'POST',
  },

  USER_LOGIN: {
    url: "/auth/login",
    method: "POST"
  },

  GET_CURRENT_USER: {
    url: "/auth/getUserStatus",
    method: "GET"
  },

  CONFIRM_REGISTER: {
    url: '/auth/confirm-register',
    method: 'POST',
  },
  RESEND_CONFIRMATION: {
    url: '/auth/resend-confirmation',
    method: 'POST',
  },
  USER_LOGIN: {
    url: '/auth/login',
    method: 'POST',
  },
  LOGIN_WITH_OTP: {
    url: '/auth/login_with_otp',
    method: 'POST',
  },

  MOU_LIST: {
    url: 'mou/listvendormou',
    method: "POST"
  },
  ADD_MOU: {
    url: "/mou/create",
    method: "POST"
  },
  VIEW_PDF_MOU: {
    url: "/mou/get_vendor_by_id",
    method: "POST"
  },
  GET_LOGOUT: {
    url: '/auth/logout',
    method: "POST"
  },
  FORGOT_PASSWORD_SEND_OTP: {
    url: "/auth/forgot_password_send_otp",
    method: "POST"
  },
  FORGOT_PASSWORD_VERIFY_OTP: {
    url: "/auth/forgot_password_confirm_otp",
    method: "POST"
  },

  VERIFY_OTP_LOGIN: {
    url: "/auth/respond_to_otp",
    method: "POST",
  },

  RESEND_OTP_LOGIN: {
    url: "/auth/resend-confirmation",
    method: "POST",
  },

  UPDATE_PIC: {
    url: '/profile/update-profile-image',
    method: "POST"
  },

  GET_ADDED_VENDORS : {
    url : "/mou/getAddedVendorMou",
    method : "GET"
  },

  DASHBOARD_WIDGETS : {
    url : "/mou/dashboard_widgets",
    method : "GET"
  },
  PROFILE_IMG_UPDATE:{
    url:"/auth/uploadprofileimage",
    method:"POST"
  },

  PREVIEW_MOU_PDF : {
    url : "/mou/previewPdf",
    method : "POST"
  }

};