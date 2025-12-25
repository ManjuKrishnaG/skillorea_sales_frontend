import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import Background from "../assets/images/auth_img/background_1.png";
import CRM from "../assets/images/auth_img/left_img.png";
import "../assets/styles/auth.css";
import { useFormik } from "formik";
import { emailValidationSchema } from "../utils/validationSchemas";
import { useAuth } from "../hooks/AuthContext";
import { toastError, toastSuccess } from "../utils/toast";
import { useNavigate } from "react-router-dom";
import { forgot_password_otp_send, forgot_password_otp_verify } from "../api_services/sales/apiService";

function SalesLogin() {
  const [showConfirm, setShowConfirm] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [forgotPassword_loading, setForgotPassword_loading] = useState(false);
  const [error, setError] = useState(false);
  const navigate = useNavigate();
  const [showConfirmAccount, setShowConfirmAccount] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2 },
    }),
  };

  const [confirmPassPayload, setConfirmPassPayload] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleResetPassword = async () => {
    if (!confirmPassPayload.email || !confirmPassPayload.otp || !confirmPassPayload.newPassword || !confirmPassPayload.confirmPassword) {
      toastError("Please fill all the fields");
      return;
    }

    if (confirmPassPayload.newPassword !== confirmPassPayload.confirmPassword) {
      toastError("Passwords do not match");
      return;
    }

    try {
      setForgotPassword_loading(true);
      const formData = new FormData();
      formData.append("email", confirmPassPayload.email);
      formData.append("otp", confirmPassPayload.otp);
      formData.append("newPassword", confirmPassPayload.newPassword);
      formData.append("confirmPassword", confirmPassPayload.confirmPassword);
      
      const response = await forgot_password_otp_verify(formData);
      console.log(response);

      if (response.data.statusCode === 200) {
        toastSuccess("Password reset successfully");
        setShowConfirmModal(false);
        setOtpVerified(false);
        setConfirmPassPayload({
          email: "",
          otp: "",
          newPassword: "",
          confirmPassword: "",
        });
      } else {
        toastError(response.data.message || "Failed to reset password");
      }
    } catch (error) {
      console.error("Error resetting password:", error);
      toastError(error.message || "Something went wrong. Please try again later.");
    } finally {
      setForgotPassword_loading(false);
    }
  };

  const verifyOtp = async () => {
    if (!confirmPassPayload.otp) {
      toastError("Please enter OTP");
      return;
    }

    try {
      setForgotPassword_loading(true);
      // Here you would typically make an API call to verify the OTP
      // For now, we'll simulate a successful verification
      // In a real app, you would replace this with your actual OTP verification API call
      const isOtpValid = true; // This would come from your API response

      if (isOtpValid) {
        setOtpVerified(true);
        toastSuccess("OTP verified successfully");
      } else {
        toastError("Invalid OTP. Please try again.");
      }
    } catch (error) {
      console.error("Error verifying OTP:", error);
      toastError("Failed to verify OTP. Please try again.");
    } finally {
      setForgotPassword_loading(false);
    }
  };

  const forgotpassword_formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: emailValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setForgotPassword_loading(true);
        const response = await forgot_password_otp_send(values);
        const result = response.data;
        console.log(result);
        
        if (result.statusCode === 201) {
          toastSuccess(result.message || "OTP sent successfully");
          setConfirmPassPayload(prev => ({
            ...prev,
            email: values.email
          }));
          setTimeout(() => {
            setShowConfirmModal(true);
          }, 1000);
        } else if (result.statusCode === 400) {
          toastError(result.message || "Invalid request. Please check your details.");
        } else if (result.statusCode === 500) {
          toastError(result.error || "Server error. Please try again later.");
        } else {
          toastError("Something went wrong. Please try again.");
        }
      } catch (error) {
        console.error("Unexpected Error:", error);
        toastError('Network error. Please check your connection and try again.');
      } finally {
        setForgotPassword_loading(false);
      }
    },
  });

  // Rest of your existing code remains the same until the modal part...


  
    const handleSubmit = (e) => {
      e.preventDefault();
      login_formik.handleSubmit();
    };
  
    const login_formik = useFormik({
      initialValues: { email: "", password: "" },
      validationSchema: emailValidationSchema,
      onSubmit: async (values, { resetForm }) => {
        try {
          console.log("Login Form Values:", values);
          setLoading(true);
          const result = await login(values);
          console.log("result", result);
          if (result.data.statusCode === 201) {
            if (result.data.userDetails) {
              toastSuccess("Student logged in successfully");
  
              setTimeout(() => {
                navigate("/dashboard", {
                  replace: true,
                  state: { userDetails: result.data.userDetails },
                });
                setLoading(false);
              }, 2000);
            }
          } else if (result.data.statusCode === 401) {
            toastError(result.data.message || "Failed to register Student");
            setShowConfirmAccount(true);
            setLoading(false);
            return;
          } else if (
            result.data.statusCode === 401 &&
            result?.message.includes("Incorrect password")
          ) {
            toastError(result.data.message);
            setLoading(false);
  
            return;
            // setShowConfirmAccount(true); // ✅ Show confirm modal ONLY here
          } else if (result.data.statusCode === 400) {
            toastError(result.data.message || "Failed to register Student");
            setShowConfirmAccount(true);
            setLoading(false);
  
            return;
          } else if (result.data.statusCode === 404) {
            toastError(result.data.message);
            setLoading(false);
  
            return;
          } else if (result.data.statusCode === 403) {
            toastError(
              result.data.message || "Invalid credentials - User not found."
            );
            setLoading(false);
  
            return;
          } else if (result.data.statusCode === 500) {
            toastError(result.data.error || "Internal server error");
            setLoading(false);
          } else {
            navigate("/login");
            setLoading(false);
          }
        } catch (error) {
          console.error("Unexpected Error:", error);
          setLoading(false);
  
          toastError("Something went wrong. Please try again.");
        }
      },
    });
  
     useEffect(() => {
      if (forgotpassword_formik?.values?.email) {
        setConfirmPassPayload((prev) => ({
          ...prev,
          email: forgotpassword_formik.values.email,
        }));
      }
    }, [forgotpassword_formik?.values?.email]);
  


  return (
    <div
      className="d-flex align-items-center min-vh-100 w-100"
      style={{
        backgroundImage: `url(${Background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        overflowX: "hidden",
      }}
    >
      {/* ... existing code ... */}


          <div className="container">
              <div className="row justify-content-center align-items-center">
                {/* Left Side Image */}
                <motion.div
                  className="col-md-6 d-none d-md-block"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <img
                    src={CRM}
                    alt="Doctor Login"
                    className="img-fluid mt-3"
                    style={{
                      maxWidth: "85%",
                      maxHeight: "600px",
                      objectFit: "contain",
                    }}
                  />
                </motion.div>
      
                {/* Right Side Form */}
                <motion.div
                  className="col-md-6"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.form
                    className="card px-5 py-4 shadow-lg auth-card"
                    style={{ maxWidth: "500px", borderRadius: "10px" }}
                    initial="hidden"
                    animate="visible"
                    variants={{
                      hidden: { opacity: 0, scale: 0.9 },
                      visible: { opacity: 1, scale: 1, transition: { delay: 0.2 } },
                    }}
                    onSubmit={handleSubmit} // ✅ attach here!
                  >
                    <motion.div
                      className="text-center mb-3"
                      variants={fadeIn}
                      custom={1}
                    >
                      <img
                        src="/logo/logo.png"
                        alt="Skillorea"
                        className="img-fluid"
                        style={{ maxWidth: "150px" }}
                        onSubmit={handleSubmit}
                      />
                    </motion.div>
      
                    <motion.h5
                      className="text-start small"
                      style={{ color: "#143658" }}
                      variants={fadeIn}
                      custom={2}
                    >
                      Login
                    </motion.h5>
      
                    {/* Email Input */}
                    {/* Email Input */}
                    <motion.div
                      className="mb-3 auth-form"
                      variants={fadeIn}
                      custom={3}
                    >
                      <label
                        className="form-label small"
                        style={{ color: "#143658" }}
                      >
                        E-mail address
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Enter E-Mail Address"
                        autoComplete="email"
                        name="email"
                        value={login_formik.values.email}
                        onChange={login_formik.handleChange}
                        onBlur={login_formik.handleBlur}
                      />
                      {login_formik.touched.email && login_formik.errors.email && (
                        <div className="text-danger small mt-1">
                          {login_formik.errors.email}
                        </div>
                      )}
                    </motion.div>
      
                    <motion.div
                      className="mb-3 auth-form"
                      variants={fadeIn}
                      custom={4}
                    >
                      <label
                        className="form-label small"
                        style={{ color: "#143658" }}
                      >
                        Password
                      </label>
                      <div className="input-group">
                        <input
                          type={showPassword ? "text" : "password"}
                          className="form-control"
                          placeholder="Enter your password"
                          autoComplete="current-password"
                          name="password"
                          value={login_formik.values.password}
                          onChange={login_formik.handleChange}
                          onBlur={login_formik.handleBlur}
                        />
                        <span
                          className="input-group-text bg-white"
                          style={{ cursor: "pointer" }}
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </span>
                      </div>
                      {login_formik.touched.password &&
                        login_formik.errors.password && (
                          <div className="text-danger small mt-1">
                            {login_formik.errors.password}
                          </div>
                        )}
                    </motion.div>
      
                    <motion.button
                     disabled={loading}
                      type="submit"
                      className="btn btn-custom w-100 mt-4 auth-btn"
                      variants={fadeIn}
                      custom={5}
                      onClick={handleSubmit}
                    >
                     {loading? "Logging in...." : "Login"}
                    </motion.button>
      
                    <motion.div
                      className="text-center mt-4 d-flex justify-content-between align-items-center"
                      variants={fadeIn}
                      custom={6}
                    >
                      <a
        data-bs-toggle="modal"
        data-bs-target="#forgotPasswordModal"
        className="small"
        style={{ color: "#143658" }}
      >
        Forgot Password
      </a>
      
                      <span className="text-muted small">
                        New to Logger?{" "}
                        <a href="/register" style={{ color: "#143658" }}>
                          Register
                        </a>
                      </span>
                    </motion.div>
      
                    <motion.div
                      className="d-flex align-items-center my-4"
                      variants={fadeIn}
                      custom={7}
                    >
                      <div className="flex-grow-1 border-top"></div>
                      <span className="mx-2 text-muted small">OR</span>
                      <div className="flex-grow-1 border-top"></div>
                    </motion.div>
      
                    <motion.a
                      href="/login-with-otp"
                      className="btn btn-custom w-100 auth-btn"
                      variants={fadeIn}
                      custom={8}
                    >
                      Login with OTP
                    </motion.a>
                  </motion.form>
                </motion.div>
              </div>
            </div>
      
             {/* ForgotPassword Modal */}
                <div
                  className="modal fade"
                  id="forgotPasswordModal"
                  data-bs-backdrop="static"
                  data-bs-keyboard="false"
                  tabindex="-1"
                  aria-labelledby="forgotPasswordModalLabel"
                  aria-hidden="true"
                >
                  <div className="modal-dialog my-1 modal-dialog-centered">
                    <div className="modal-content">
                      <div className="modal-body">
                        <div className="container p-4">
                          <form onSubmit={forgotpassword_formik.handleSubmit}>
                            <div className="d-flex flex-column align-items-center">
                              <div className="col-10 mb-3 ">
                                <label
                                  htmlFor="studentName"
                                  className="form-label text-dark fw-semibold"
                                  style={{ marginBottom: "4px" }}
                                >
                                  Reset your Password
                                </label>
                              </div>
                              <div className="col-10 mb-3 ">
                                <label
                                  htmlFor="studentName"
                                  className="form-label text-muted small"
                                  style={{ marginBottom: "4px" }}
                                >
                                  Forgot your password?
                                </label>
                              </div>
                              <div className="col-10 mb-3 ">
                                <label
                                  htmlFor="studentName"
                                  className="form-label text-dark small"
                                  style={{ marginBottom: "4px" }}
                                >
                                  Please enter your registered E-mail address and We’ll
                                  send you reset password link to you.
                                </label>
                              </div>
                              <div className="col-10 mb-3">
                                <input
                                  type="email"
                                  // className="form-control form-control-lg mx-auto"
                                  className={`form-control form-control-lg mx-auto ${forgotpassword_formik.touched.email &&
                                    forgotpassword_formik.errors.email
                                    ? "is-invalid"
                                    : ""
                                    }`}
                                  id="email"
                                  placeholder="Enter E-Mail Address"
                                  {...forgotpassword_formik.getFieldProps(
                                    "email"
                                  )}
                                />
                                {forgotpassword_formik.touched.email &&
                                  forgotpassword_formik.errors.email && (
                                    <div className="invalid-feedback-error">
                                      {forgotpassword_formik.errors.email}
                                    </div>
                                  )}
                              </div>
                              <div className="col-10 mb-3">
                                {/* <a href="/login/new_password" className="btn btn-custom w-100 mt-3">
                                                          Send mail
                                                      </a> */}
                                <button
                                  type="submit"
                                  className="btn btn-custom w-100 mt-2"
                                  disabled={forgotPassword_loading}
                                >
                                  {forgotPassword_loading ? "Submitting..." : "Send Mail"}
                                </button>
                                {error && (
                                  <div style={{ color: "red" }} aria-live="polite">
                                    {error}
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="mt-md-2 mt-lg-2 mt-xl-2 px-4">
                              <div>
                                <span className="small" data-bs-dismiss="modal">
                                  <i class="fa-solid fa-arrow-left me-2"></i>Back to{" "}
                                  <a
                                    href="#"
                                    style={{ color: " #170645" }}
                                    className="fw-semibold text-decoration-none"
                                  >
                                    Sign In
                                  </a>{" "}
                                </span>
                              </div>
                            </div>
                          </form>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>



      {showConfirmModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
          }}
        >
          <div className="px-5 py-4"
            style={{
              backgroundColor: '#efefef',
              borderRadius: '16px',
              width: '90%',
              maxWidth: '500px',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
            }}
          >
            <div className="d-flex justify-content-center mt-2">
              <img src="\images\logo\new_logo.png" alt="logo" className="logo" />
            </div>
            <p className="mt-3 mb-1"
              style={{
                fontSize: '15px',
                fontWeight: '600',
                color: '#170645',
                marginBottom: '20px',
              }}
            >
              {otpVerified ? "Create a New Password" : "Verify OTP"}
            </p>
            <p className="small text-muted mb-3">
              {otpVerified ? "Set a secure password to protect your account" : "Enter the OTP sent to your email"}
            </p>
            
            {/* OTP Field - shown always */}
            <div className="row g-3 text-start mb-3">
              <div className="col-md-4">
                <label htmlFor="otp" className="small">Enter OTP</label>
              </div>
              <div className="col-md-8">
                <input
                  type="text"
                  className="form-control"
                  id="otp"
                  value={confirmPassPayload.otp} 
                  maxLength={6}
                  disabled={otpVerified}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^\d{0,6}$/.test(value)) {
                      setConfirmPassPayload((prev) => ({
                        ...prev,
                        otp: value,
                      }));
                    }
                  }}
                  placeholder="Enter 6-digit OTP"
                />
              </div>
            </div>

            {/* Only show password fields after OTP is verified */}
            {otpVerified && (
              <>
                {/* Password Field */}
                <div className="row g-3 text-start mb-3">
                  <div className="col-md-4">
                    <label htmlFor="password" className="small">Password</label>
                  </div>
                  <div className="col-md-8 position-relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control"
                      id="password"
                      value={confirmPassPayload.newPassword}
                      onChange={(e) =>
                        setConfirmPassPayload((prev) => ({
                          ...prev,
                          newPassword: e.target.value,
                        }))
                      }
                      placeholder="Enter new password"
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="position-absolute top-50 end-0 translate-middle-y me-3"
                      style={{ cursor: "pointer" }}
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </span>
                  </div>
                </div>

                {/* Confirm Password Field */}
                <div className="row g-3 text-start mb-3">
                  <div className="col-md-4">
                    <label htmlFor="confirmPassword" className="small">Confirm Password</label>
                  </div>
                  <div className="col-md-8 position-relative">
                    <input
                      type={showConfirm ? "text" : "password"}
                      className="form-control"
                      id="confirmPassword"
                      value={confirmPassPayload.confirmPassword}
                      onChange={(e) =>
                        setConfirmPassPayload((prev) => ({
                          ...prev,
                          confirmPassword: e.target.value,
                        }))
                      }
                      placeholder="Confirm new password"
                    />
                    <span
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="position-absolute top-50 end-0 translate-middle-y me-3"
                      style={{ cursor: "pointer" }}
                    >
                      {showConfirm ? <FaEyeSlash /> : <FaEye />}
                    </span>
                  </div>
                </div>
              </>
            )}

            <div className="mt-3">
              <button
                onClick={otpVerified ? handleResetPassword : verifyOtp}
                disabled={forgotPassword_loading}
                style={{
                  backgroundColor: '#170645',
                  color: '#FFFFFF',
                  padding: '8px 32px',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  width: '100%',
                  cursor: 'pointer',
                }}
              >
                {forgotPassword_loading 
                  ? "Processing..." 
                  : otpVerified 
                    ? "Reset Password" 
                    : "Verify OTP"}
              </button>
            </div>
            
            <div className="d-flex justify-content-evenly mt-3">
              <button 
                className="btn btn-link" 
                style={{ color: '#170645', fontSize: '14px' }}
                onClick={() => {
                  setShowConfirmModal(false);
                  setOtpVerified(false);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SalesLogin;