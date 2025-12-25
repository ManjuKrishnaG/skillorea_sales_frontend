import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import Background from "../assets/images/auth_img/background_1.png";
import CRM from "../assets/images/auth_img/left_img.png";
import "../assets/styles/auth.css";
import { useFormik } from "formik";
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { registerAdminApi } from "../api_services/sales/apiService";
import { sales_registration_Validation_Schema } from "../utils/validationSchemas";
import { registerAdmin } from "../redux/authSlice";
import { useDispatch } from "react-redux";
import { toastError, toastSuccess } from "../utils/toast";
import { useNavigate } from "react-router-dom";
import Confirm_Account from "../screens/confirmEmail";



function SalesRegister() {
    const [registeredEmail, setRegisteredEmail] = useState('');

    const [showConfirmAccount, setShowConfirmAccount] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const initialValues = {
        firstName: '',
        lastName: '',
        email: '',
        mobileNumber: '',
        password: '',
    };

    const handleSubmit = async (values, { setSubmitting, setFieldError, resetForm }) => {
        try {
            setIsSubmitting(true);

            const response = await dispatch(registerAdmin({
                firstName: values.firstName,
                lastName: values.lastName,
                email: values.email,
                phoneNumber: values.mobileNumber,
                password: values.password,
            }));



            // Success case
            if (response.payload?.data?.statusCode === 201) {

                toastSuccess(response.payload?.data?.message || 'Registration successful!');
                setRegisteredEmail(values.email);
                setShowConfirmAccount(true);
                resetForm();
            }

            // Known failure case
            else if (response.payload?.data?.statusCode === 400 || response.payload?.data?.statusCode === 400) {
                toastError(response.payload?.data?.message || 'Registration failed. Please try again.');
            }



        } catch (error) {
            console.error('Registration error:', error);

            if (error.response?.data?.fieldErrors) {
                Object.keys(error.response.data.fieldErrors).forEach(field => {
                    setFieldError(field, error.response.data.fieldErrors[field]);
                });
            } else {
                setFieldError('general', error.response?.data?.message || 'Registration failed. Please try again.');
                toastError(error.response?.data?.message || 'Registration failed. Please try again.');
            }
        } finally {
            setIsSubmitting(false);
            setSubmitting(false);
        }
    };

    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: { delay: i * 0.2 },
        }),
    };



    return (
        <>
            {showConfirmAccount && registeredEmail ? (
                <>
                    <Confirm_Account email={registeredEmail} />
                </>
            ) : (

                <div
                    className="d-flex align-items-center min-vh-100 w-100"
                    style={{
                        backgroundImage: `url(${Background})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        overflowX: "hidden",
                    }}
                >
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
                            {/* <motion.h5 className="text-start fs-5 fw-bold" style={{ color: "#143658" }} variants={fadeIn} custom={2}>
                                Register
                            </motion.h5> */}

                            {/* Right Side Form */}
                            <motion.div
                                className="col-md-6"
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <motion.div
                                    className="card px-5 py-3 shadow-lg auth-card"
                                    style={{
                                        maxWidth: "500px",
                                        borderRadius: "10px",
                                    }}
                                    initial="hidden"
                                    animate="visible"
                                    variants={{
                                        hidden: { opacity: 0, scale: 0.9 },
                                        visible: {
                                            opacity: 1,
                                            scale: 1,
                                            transition: { delay: 0.2 },
                                        },
                                    }}
                                >
                                    <motion.div className="text-center mb-3" variants={fadeIn} custom={1}>
                                        <img
                                            src="/logo/logo.png"
                                            alt="Skillorea"
                                            className="img-fluid"
                                            style={{ maxWidth: "150px" }}
                                        />
                                    </motion.div>
                                    <motion.h5 className="text-start fs-5 fw-bold" style={{ color: "#143658" }} variants={fadeIn} custom={2}>
                                        Register
                                    </motion.h5>

                                    <Formik
                                        initialValues={initialValues}
                                        validationSchema={sales_registration_Validation_Schema}
                                        onSubmit={handleSubmit}
                                    >
                                        {({ errors, touched, isSubmitting: formikSubmitting }) => (
                                            <Form noValidate>
                                                {/* General Error Display */}
                                                <ErrorMessage name="general" component="div" className="alert alert-danger mb-3" />

                                                {/* First Name */}
                                                <motion.div className="mb-3 auth-form" variants={fadeIn} custom={3}>
                                                    <label className="form-label small fw-semibold" style={{ color: "#143658" }}>
                                                        First Name <span className="text-danger">*</span>
                                                    </label>
                                                    <Field
                                                        type="text"
                                                        name="firstName"
                                                        className={`form-control ${errors.firstName && touched.firstName ? 'is-invalid' : ''}`}
                                                        placeholder="Enter First Name"
                                                    />
                                                    <ErrorMessage name="firstName" component="div" className="invalid-feedback" />
                                                </motion.div>

                                                {/* Last Name */}
                                                <motion.div className="mb-3 auth-form" variants={fadeIn} custom={3}>
                                                    <label className="form-label small fw-semibold" style={{ color: "#143658" }}>
                                                        Last Name <span className="text-danger">*</span>
                                                    </label>
                                                    <Field
                                                        type="text"
                                                        name="lastName"
                                                        className={`form-control ${errors.lastName && touched.lastName ? 'is-invalid' : ''}`}
                                                        placeholder="Enter Last Name"
                                                    />
                                                    <ErrorMessage name="lastName" component="div" className="invalid-feedback" />
                                                </motion.div>

                                                {/* Email */}
                                                <motion.div className="mb-3 auth-form" variants={fadeIn} custom={4}>
                                                    <label className="form-label small fw-semibold" style={{ color: "#143658" }}>
                                                        E-mail address <span className="text-danger">*</span>
                                                    </label>
                                                    <Field
                                                        type="email"
                                                        name="email"
                                                        className={`form-control ${errors.email && touched.email ? 'is-invalid' : ''}`}
                                                        placeholder="Enter Email Address"
                                                    />
                                                    <ErrorMessage name="email" component="div" className="invalid-feedback" />
                                                </motion.div>

                                                {/* Mobile Number */}
                                                <motion.div className="mb-3 auth-form" variants={fadeIn} custom={5}>
                                                    <label className="form-label small fw-semibold" style={{ color: "#143658" }}>
                                                        Mobile number <span className="text-danger">*</span>
                                                    </label>

                                                    <div className="input-group">
                                                        <span className="input-group-text d-flex align-items-center" style={{ borderTopLeftRadius: "10px", borderBottomLeftRadius: "10px"}}>
                                                            <img
                                                                src="/images/flag.png"
                                                                className="me-1"
                                                                style={{ width: "20px", height: "14px", objectFit: "cover" }}
                                                                alt="flag"
                                                            />
                                                            +91
                                                        </span>

                                                        <Field
                                                            type="tel"
                                                            name="mobileNumber"
                                                            className={`form-control ${errors.mobileNumber && touched.mobileNumber ? 'is-invalid' : ''}`}
                                                            placeholder="Enter Mobile number"
                                                            maxLength={10}
                                                            onInput={(e) => {
                                                                let value = e.target.value.replace(/\D/g, '').slice(0, 10);
                                                                if (value.length === 1 && !/[6-9]/.test(value[0])) {
                                                                    value = '';
                                                                }
                                                                e.target.value = value;
                                                            }}
                                                        />
                                                        <ErrorMessage name="mobileNumber" component="div" className="invalid-feedback" />
                                                    </div>
                                                </motion.div>



                                                {/* Password */}
                                                <motion.div className="mb-3 auth-form" variants={fadeIn} custom={6}>
                                                    <label className="form-label small fw-semibold" style={{ color: "#143658" }}>
                                                        Password <span className="text-danger">*</span>
                                                    </label>
                                                    <div className="input-group">
                                                        <Field
                                                            type={showPassword ? "text" : "password"}
                                                            name="password"
                                                            className={`form-control ${errors.password && touched.password ? 'is-invalid' : ''}`}
                                                            placeholder="Enter Password"
                                                        />
                                                        <span
                                                            className="input-group-text bg-white"
                                                            style={{ cursor: "pointer" }}
                                                            onClick={() => setShowPassword(!showPassword)}
                                                        >
                                                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                                                        </span>
                                                    </div>
                                                    <ErrorMessage name="password" component="div" className="invalid-feedback d-block" />
                                                </motion.div>

                                                {/* Register Button */}
                                                <motion.div
                                                    variants={fadeIn}
                                                    initial="hidden"
                                                    animate="visible"
                                                    custom={7}
                                                    className="mt-3"
                                                >
                                                    <motion.button
                                                        type="submit"
                                                        disabled={isSubmitting || formikSubmitting}
                                                        className="btn w-100"
                                                        style={{
                                                            padding: "10px 20px",
                                                            backgroundColor: "#06103B",
                                                            color: "white",
                                                            border: "none",
                                                            borderRadius: "6px",
                                                            fontSize: "14px",
                                                            fontWeight: "500",
                                                            cursor: isSubmitting || formikSubmitting ? "not-allowed" : "pointer",
                                                            opacity: isSubmitting || formikSubmitting ? 0.7 : 1,
                                                        }}
                                                    >
                                                        {isSubmitting || formikSubmitting ? (
                                                            <>
                                                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                                Registering...
                                                            </>
                                                        ) : (
                                                            'Register'
                                                        )}
                                                    </motion.button>
                                                </motion.div>

                                                {/* Sign In Link */}
                                                <motion.div
                                                    className="d-flex justify-content-end align-items-center mt-3 small"
                                                    variants={fadeIn}
                                                    initial="hidden"
                                                    animate="visible"
                                                    custom={8}
                                                >
                                                    <div>
                                                        Existing Logger?{" "}
                                                        <a
                                                            href="/login"
                                                            className="fw-bold text-decoration-none"
                                                            style={{ color: "#1C0140" }}
                                                        >
                                                            Sign In
                                                        </a>
                                                    </div>
                                                </motion.div>
                                            </Form>
                                        )}
                                    </Formik>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default SalesRegister;
