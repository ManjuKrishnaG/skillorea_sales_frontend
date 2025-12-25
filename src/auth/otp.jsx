import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
// import Background from "../../assets/images/auth_images/auth_img.png";
// import New_Logo from "../../assets/images/logos/new_logo.png";
// import CRM from "../../assets/images/auth_images/auth_img.png";
import CRM from "../assets/images/auth_img/left_img.png";
import New_Logo from "../assets/images/logos/new_logo.png";
import "../assets/styles/auth.css";
import "../assets/styles/custom.css";
import { useDispatch, useSelector } from "react-redux";

import { useLocation, useNavigate } from "react-router-dom";
// import { login_with_mobile_otp, login_with_mobile_otp_verify } from "../../redux/student/studentSlice";
import { toastError, toastSuccess } from "../utils/toast";
import { useAuth } from "../hooks/AuthContext";
import { login_with_mobile_otp_verify } from "../redux/authSlice";
import { login_with_mobile_otp } from "../api_services/sales/apiService";



function Otp_Login() {
    const [resendTimer, setResendTimer] = useState(30);
    const [isResending, setIsResending] = useState(false);
    const [logger, setLogger] = useState(false)

    const [showPassword, setShowPassword] = useState(false);
    //  const { verifyChallenge_loading, error, studentData } = useSelector((state) => state.student);
    const dispatch = useDispatch()
    const inputRefs = useRef([])
    const authContext = useAuth();
    const { setUser } = useAuth()
    const [otp, setOtp] = useState(Array(6).fill(""));
    const location = useLocation()
    const username = location?.state?.username
    const session = location?.state?.session
    const phoneNumber = location?.state?.phoneNumber
    const [newSession, setNewSession] = useState(session)
    const navigate = useNavigate()
    const handleChange = (element, index) => {
        const value = element.value.replace(/\D/, ""); // Only digits
        if (!value) return;

        const newOtp = [...otp]
        newOtp[index] = value;
        setOtp(newOtp)

        if (index < 5) {
            inputRefs.current[index + 1].focus();
        }
    }

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace") {
            const newOtp = [...otp]
            newOtp[index] = ""
            setOtp(newOtp)

            if (index > 0) {
                inputRefs.current[index - 1].focus();
            }
        }
    }
    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: { delay: i * 0.2 },
        }),
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (otp.join("").length !== 6) {
            toastError("Please enter a valid OTP");
            return;
        }

        if (!username || !session) {
            toastError("Something went wrong. Please try again later.");
            return;
        }



        const formData = new FormData();
        formData.append("username", username);
        const sessionId = localStorage.getItem("sessionId")
        formData.append("session", sessionId);
        formData.append("otp", otp.join(""));
        setLogger(true)

        try {
            const result = await dispatch(login_with_mobile_otp_verify(formData));
            console.log("result", result);

            if (login_with_mobile_otp_verify.fulfilled.match(result)) {
                const { message, userDetails } = result.payload.data;
                toastSuccess(message || "Logged in successfully");
                setUser(userDetails);
                setTimeout(() => {
                    navigate('/sales_dashboard');
                }, 2000);
            } else if (login_with_mobile_otp_verify.rejected.match(result)) {
                const { message, data, statusCode } = result.payload;
                console.log(statusCode)
                console.log(data)
                if (statusCode === 403) {
                    toastError(data.message)
                    setNewSession(data.session);
                    localStorage.setItem("sessionId", data.session)
                }

                if (statusCode === 400) {
                    toastError("Too many failed attempts, please request new otp")
                }
            }
        } catch (error) {
            console.log(error)
            toastError("Unexpected error occurred");
        } finally {
            setLogger(false);
        }
    }



    const otpSentRef = useRef(false);

    useEffect(() => {
        localStorage.setItem("sessionId", session)
    }, [])

    const handleResend = async () => {
        // Prevent multiple clicks during timer or while already resending
        if (resendTimer > 0 || isResending) {

            return;
        }

        setIsResending(true);
        const formData = new FormData();
        formData.append("phoneNumber", phoneNumber);

        try {
            const result = await (login_with_mobile_otp(formData));
            console.log(result)
            const { message, statusCode, session } = result.data;
            if (statusCode === 201) {
                toastSuccess(message)
                setNewSession(session);
                localStorage.removeItem("sessionId")
                localStorage.setItem("sessionId", session)
                setResendTimer(30);
            }

        } catch (error) {
            console.error("Error in handleResend:", error);
            toastError("Something went wrong. Please try again.");
        } finally {
            setIsResending(false);
        }
    };

    // Remove this useEffect completely
    // useEffect(() => {
    //     if (phoneNumber && !otpSentRef.current) {
    //         otpSentRef.current = true;
    //         handleResend();
    //     }
    // }, [phoneNumber]);


    useEffect(() => {
        if (resendTimer === 0) return;

        const interval = setInterval(() => {
            setResendTimer((prev) => {
                if (prev <= 1) {
                    clearInterval(interval);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [resendTimer]);


    const formatTimer = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    };



    return (
        <div
            className="d-flex auth_bg align-items-center min-vh-100 w-100"
        //   style={{
        //     backgroundImage: `url(${Background})`,
        //     backgroundSize: "cover",
        //     backgroundPosition: "center",
        //     overflowX: "hidden",
        //   }}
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

                    {/* Right Side Form */}
                    <motion.div
                        className="col-md-6"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <motion.div
                            className="card px-5 py-4 shadow-lg auth-card"
                            style={{ maxWidth: "500px", borderRadius: "10px" }}
                            initial="hidden"
                            animate="visible"
                            variants={{
                                hidden: { opacity: 0, scale: 0.9 },
                                visible: { opacity: 1, scale: 1, transition: { delay: 0.2 } },
                            }}
                        >
                            <motion.div className="text-center mb-3" variants={fadeIn} custom={1}>
                                <img
                                    src={New_Logo}
                                    alt="Skillorea"
                                    className="img-fluid"
                                    style={{ maxWidth: "150px" }}
                                />
                            </motion.div>

                            <motion.h5 className="text-center fw-bold" style={{ color: "#143658" }} variants={fadeIn} custom={2}>
                                Welcome back!
                            </motion.h5>
                            <motion.h5 className="text-start small fw-bold mt-3" style={{ color: "#143658" }} variants={fadeIn} custom={3}>
                                Login
                            </motion.h5>

                            {/* Email Input */}
                            <form>

                                <motion.div className="mb-3 auth-form" variants={fadeIn} custom={4}>
                                    <label className="form-label small mb-4" style={{ color: "#143658" }}>
                                        Enter the One-Time Password (OTP)
                                        sent to your
                                        registered mobile number/email.                                </label>
                                    <label className="form-label small text-muted" style={{ color: "#143658" }}>
                                        OTP                            </label>
                                    <div id="otp" class="inputs d-flex flex-row justify-content-center mt-2">
                                        {otp.map((digit, index) => (
                                            <input
                                                key={index}
                                                className="m-2 text-center form-control rounded"
                                                type="text"
                                                maxLength={1}
                                                value={digit}
                                                ref={(el) => (inputRefs.current[index] = el)}
                                                onChange={(e) => handleChange(e.target, index)}
                                                onKeyDown={(e) => handleKeyDown(e, index)}
                                                style={{ padding: "12px", width: "50px" }}
                                            />
                                        ))}
                                    </div>
                                </motion.div>



                                <motion.button
                                    className="btn mt-4"
                                    style={{
                                        padding: '10px 20px',
                                        backgroundColor: '#170645',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '10px',
                                        fontSize: '14px',
                                        fontWeight: '500',
                                        cursor: 'pointer',
                                        width: '100%',
                                    }}
                                    variants={fadeIn}
                                    custom={5}
                                    onClick={handleSubmit}
                                    disabled={logger || otp.join("").length !== 6}

                                >
                                    {logger ? "Logging in" : "Log In"}
                                </motion.button>
                            </form>

                            <motion.div
                                className="text-center mt-4 d-flex justify-content-between align-items-center"
                                variants={fadeIn}
                                custom={6}
                            >
                                <span
                                    className="small fw-semibold"
                                    style={{
                                        color: (resendTimer > 0 || isResending) ? "gray" : "#170645",
                                        cursor: (resendTimer > 0 || isResending) ? "not-allowed" : "pointer",
                                        opacity: isResending ? 0.7 : 1
                                    }}
                                    onClick={handleResend}
                                >
                                    {isResending ? "Sending..." : "Resend"}
                                    {resendTimer > 0 && (
                                        <span className="text-muted text-decoration-none ms-1">
                                            {formatTimer(resendTimer)}
                                        </span>
                                    )}
                                </span>

                                <span className="text-muted small fw-semibold">
                                    New to Logger? <a href="/register" style={{ color: "#170645" }}>Sign Up</a>
                                </span>
                            </motion.div>

                            <motion.div className="d-flex align-items-center my-4" variants={fadeIn} custom={7}>
                                <div className="flex-grow-1 border-top"></div>
                                <span className="mx-2 text-muted small">OR</span>
                                <div className="flex-grow-1 border-top"></div>
                            </motion.div>

                            <motion.button
                                onClick={() => window.location.href = "/login"}
                                className="btn"
                                style={{
                                    padding: '10px 20px',
                                    backgroundColor: '#170645',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '10px',
                                    fontSize: '14px',
                                    fontWeight: '500',
                                    cursor: 'pointer',
                                    width: '100%',
                                }}
                                variants={fadeIn}
                                custom={8}
                            >
                                Sign In with Password
                            </motion.button>

                            <motion.footer
                                className="footer d-flex justify-content-center py-3 mt-md-0 mt-lg-2 mt-xl-2"
                                variants={fadeIn}
                                custom={9}
                            >
                                <motion.a
                                    href="#"
                                    className="text-decoration-none me-3 small"
                                    style={{ color: "#170645" }}
                                    variants={fadeIn}
                                    custom={10}
                                >
                                    Customer Support
                                </motion.a>
                                <span className="divider-vertical mx-2"></span>
                                <motion.a
                                    href="#"
                                    className="text-decoration-none small"
                                    style={{ color: "#170645" }}
                                    variants={fadeIn}
                                    custom={11}
                                >
                                    Terms of Service
                                </motion.a>
                            </motion.footer>

                        </motion.div>
                    </motion.div>
                </div>
            </div>
            <style>
                {`
            .otp-label {
                font-size: 14px;
                color: gray;
                margin-bottom: 10px;
                }

                .otp-input {
                width: 50px;
                height: 50px;
                border: 1px solid #5f4b8b;
                border-radius: 12px;
                text-align: center;
                font-size: 20px;
                background-color: #faf8ff;
                color: #333;
                }

                .otp-input:focus {
                border: 2px solid #5f4b8b;
                outline: none;
                }

                .otp-wrapper {
                display: flex;
                gap: 12px;
                justify-content: space-between;
                }`}
            </style>
        </div>
    );
}

export default Otp_Login;
