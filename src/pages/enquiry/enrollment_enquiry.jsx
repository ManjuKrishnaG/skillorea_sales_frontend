import React, { useEffect, useState } from "react";
import "../../assets/styles/dashboard.css";
import { FaPhone, FaComments, FaEnvelope } from "react-icons/fa";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const Enrollment_Enquiry_Support = () => {
    const [selectedIssue, setSelectedIssue] = useState("");
    const [customIssue, setCustomIssue] = useState("");

    const issueList = [
        { id: 1, name: "Login Issue" },
        { id: 2, name: "Payment Issue" },
        { id: 3, name: "Technical Support" },
        { id: 4, name: "Other" },
    ];

    const handleIssueChange = (e) => {
        setSelectedIssue(e.target.value);
        if (e.target.value !== "other") {
            setCustomIssue("");
        }
    };

    return (
        <>
            <div className="dashboard">
                <div id="page-content-wrapper">
                    <Container className="my-5">
                        <div className="my-1 text-center d-flex justify-content-between">
                            <p className="fw-bold fs-5" style={{ color: "#170645" }}>
                                <img src="/images/logo/new_logo.png" alt="" className="logo" />
                            </p>
                            <div className="text-center">
                                <Link
                                    to="/login"
                                    className="btn px-4 me-2 py-2"
                                    style={{
                                        background: "#170645",
                                        color: "#fff",
                                        fontSize: "14px",
                                    }}
                                >
                                    Login
                                </Link>
                            </div>
                        </div>
                        <Row className="rounded-3 p-4 bg-white">
                            {/* Left Side - Contact Info */}
                            <Col md={5} className="pe-md-5 mb-4 mb-md-0">
                                <h5 className="fw-bold mb-3">Submit Your Enquiry</h5>
                                <p className="text-muted mb-4">
                                    We're here to help you! Please fill out the form below to let us know your question or concern. Our team will get back to you promptly with a personalised solution.
                                </p>

                                <div className="d-flex align-items-center mb-3">
                                    <div className="icon-circle me-3">
                                        <FaPhone />
                                    </div>
                                    <a
                                        href="tel: +91 99 40 50 60 90"
                                        className="small text-decoration-none text-dark"
                                    >
                                        +91 99 40 50 60 90
                                    </a>
                                </div>

                                <div className="d-flex align-items-center mb-3">
                                    <div className="icon-circle me-3">
                                        <FaEnvelope />
                                    </div>
                                    <a
                                        href="mailto:info@skillorea.com"
                                        className="small text-decoration-none text-dark"
                                    >
                                        info@skillorea.com
                                    </a>
                                </div>
                            </Col>

                            {/* Right Side - Form */}
                            <Col md={7}>
                                <Form>
                                    <Row>
                                        <Col md={6} className="mb-3">
                                            <label htmlFor="" className="small mb-2">
                                                Name <span className="text-danger fs-6">*</span>
                                            </label>
                                            <Form.Control
                                                className="form-control form-control-lg"
                                                type="text"
                                                placeholder="Enter Your Name"
                                            />
                                        </Col>
                                        <Col md={6} className="mb-3">
                                            <label htmlFor="" className="small mb-2">
                                                Mobile Number <span className="text-danger fs-6">*</span>
                                            </label>
                                            <div className="input-group">
                                                <span
                                                    className="input-group-text bg-white align-items-center"
                                                    style={{ fontSize: "1rem", padding: "0.5rem 0.75rem" }}
                                                >
                                                    <img
                                                        src="/assets/images/flag.png"
                                                        className="me-1"
                                                        style={{ width: "20px" }}
                                                        alt=""
                                                    />
                                                    +91
                                                </span>
                                                <input
                                                    type="tel"
                                                    className="form-control"
                                                    placeholder="Enter Mobile number"
                                                />
                                            </div>
                                        </Col>
                                    </Row>

                                    <Row>
                                        <Col md={6} className="mb-3">
                                            <label htmlFor="" className="small mb-2">
                                                Email <span className="text-danger fs-6">*</span>
                                            </label>
                                            <Form.Control
                                                className="form-control form-control-lg"
                                                type="email"
                                                placeholder="Enter Email address"
                                            />
                                        </Col>
                                        <Col md={6} className="mb-3">
                                            <Form.Group className="mb-3">
                                                <label htmlFor="" className="small mb-2">
                                                    Your Message <span className="text-danger fs-6">*</span>
                                                </label>
                                                <Form.Control
                                                    as="textarea"
                                                    rows={4}
                                                    placeholder="Enter a Message"
                                                />
                                            </Form.Group>
                                        </Col>
                                    </Row>
                                    <div className="d-flex justify-content-end">
                                        <Button
                                            type="button"
                                            style={{
                                                padding: "10px 0",
                                                width: "350px",
                                                backgroundColor: "#06103B",
                                                color: "white",
                                                border: "none",
                                                borderRadius: "4px",
                                                fontSize: "14px",
                                                fontWeight: "500",
                                                cursor: "pointer",
                                            }}
                                        >
                                            Send a request
                                        </Button>
                                    </div>
                                </Form>
                            </Col>
                        </Row>
                    </Container>
                </div>
            </div>
            <style>
                {`
        .icon-circle {
            width: 40px;
            height: 40px;
            background-color: #f2f2f2 !important;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #2b2b2b;
            font-size: 16px;
            box-shadow: 4.0px 3.0px 8.0px hsl(0deg 0% 0% / 0.20);
        }

        .submit-btn {
            background-color: #0c0c55;
            border: none;
            color: #fff;
            font-weight: 500;
            padding: 12px 0;
            border-radius: 5px;
        }

        .submit-btn:hover {
            background-color: #000040;
        }
      `}
            </style>
        </>
    );
};

export default Enrollment_Enquiry_Support;
