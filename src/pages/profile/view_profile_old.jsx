import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";

import { Button, Modal, Form } from "react-bootstrap";
import { BsCheckCircleFill } from "react-icons/bs";
import { useNavigate } from 'react-router-dom';
const SalesProfile = () => {
    const [isToggled, setIsToggled] = useState(false); // ✅ define state first

    const toggleSidebar = () => setIsToggled((prev) => !prev); // ✅ now it's safe to use
    const [imageName, setImageName] = useState("");
    const [imageSrc, setImageSrc] = useState("");

    const handleViewClick = (src, name) => {
        setImageSrc(src);
        setImageName(name);
    };

    const navigate = useNavigate();

    // modal
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    return (
        <>
            <div className="dashboard">
                <Navbar toggleSidebar={toggleSidebar} />

                <div id="wrapper" className={isToggled ? "toggled" : ""}>
                    <Std_Sidebar isToggled={isToggled} />
                    <div id="page-content-wrapper">
                        <div className="container-fluid mt-4">
                            <div class="cover-photo">
                                <img
                                    src="/logo/new_logo.png"
                                    class="profile"
                                    onError={(e) => {
                                        e.target.src = "/icon/favicon.png";
                                    }}
                                />
                            </div>

                            <h3 class="profile-name">Sowbarnika</h3>

                            <div className="container py-4">
                                {/* Personal Details */}
                                <div className="card mb-4 shadow-sm border-0 rounded-4 py-3 px-2">
                                    <div className="card-body">
                                        <div className="d-flex justify-content-between align-items-start">
                                            <p className=" fw-bold">Personal Details</p>
                                            <Button onClick={() => navigate('/parent_profile')} className="" style={{
                                                padding: '8px 20px',
                                                backgroundColor: '#06103B',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '4px',
                                                fontSize: '14px',
                                                fontWeight: '500',
                                                cursor: 'pointer'
                                            }}>Edit profile</Button>
                                        </div>
                                        <hr className="my-2" />
                                        <div className="row mb-2">
                                            <div className="col-sm-3 small fw-medium">Name</div>
                                            <div className="col-sm-1">:</div>
                                            <div className="col-sm-8 small">AR Academy</div>
                                        </div>
                                        <div className="row mb-2">
                                            <div className="col-sm-3 small fw-medium">Mobile number</div>
                                            <div className="col-sm-1">:</div>
                                            <div className="col-sm-6 small">99999 88888</div>
                                            <div className="col-sm-2  fw-semibold d-flex align-items-center small" style={{ color: '#4CAF50' }}>
                                                <BsCheckCircleFill className="me-1" style={{ fontSize: "15px" }} /> Verified
                                            </div>
                                        </div>
                                        <div className="row mb-2">
                                            <div className="col-sm-3 small fw-medium">E-mail Address</div>
                                            <div className="col-sm-1">:</div>
                                            <div className="col-sm-6 small">ARAcademy@gmail.com</div>
                                            <div className="col-sm-2">
                                                <Button size="sm" onClick={handleShow} style={{
                                                    padding: '5px 20px',
                                                    backgroundColor: '#06103B',
                                                    color: 'white',
                                                    border: 'none',
                                                    borderRadius: '4px',
                                                    fontSize: '14px',
                                                    fontWeight: '500',
                                                    cursor: 'pointer'
                                                }}>Verify</Button>
                                            </div>
                                            {/* ✅ Modal */}
                                            <Modal show={show} onHide={handleClose} centered>
                                                <Modal.Header closeButton>
                                                    <Modal.Title>OTP Verification</Modal.Title>
                                                </Modal.Header>
                                                <Modal.Body>
                                                    <p className="text-muted small text-center mx-5">Enter the 6-digit code sent to your mobile device</p>

                                                    {/* OTP Inputs */}
                                                    <div className="d-flex justify-content-evenly mb-3">
                                                        {[...Array(6)].map((_, i) => (
                                                            <Form.Control
                                                                key={i}
                                                                type="text"
                                                                maxLength="1"
                                                                className="text-center"
                                                                style={{ width: '50px', height: '50px', fontSize: '20px' }}
                                                            />
                                                        ))}
                                                    </div>

                                                    {/* Resend Text */}
                                                    <div className="text-center text-muted small">
                                                        Didn't receive code? <a href="" style={{ color: '#170645', cursor: 'pointer' }}>Resend</a>
                                                    </div>
                                                </Modal.Body>
                                                <Modal.Footer className="d-flex justify-content-center">
                                                    <Button onClick={handleClose} style={{
                                                        padding: '10px 0',
                                                        backgroundColor: 'white',
                                                        color: '#111',
                                                        border: '1px solid #d1d5db',
                                                        borderRadius: '4px',
                                                        fontSize: '14px',
                                                        fontWeight: '500',
                                                        cursor: 'pointer'
                                                    }}>
                                                        Cancel
                                                    </Button>
                                                    <Button onClick={() => alert('OTP Verified')} style={{
                                                        padding: '10px 0',
                                                        backgroundColor: '#06103B',
                                                        color: 'white',
                                                        border: 'none',
                                                        borderRadius: '4px',
                                                        fontSize: '14px',
                                                        fontWeight: '500',
                                                        cursor: 'pointer'
                                                    }}>
                                                        Verify
                                                    </Button>
                                                </Modal.Footer>
                                            </Modal>
                                        </div>
                                        <div className="row">
                                            <div className="col-sm-3 small fw-medium">About</div>
                                            <div className="col-sm-1">:</div>
                                            <div className="col-sm-8 small">
                                                <p className="mb-0 text-secondary">
                                                    Lorem ipsum dolor sit amet consectetur. Dui nec pharetra et malesuada sagittis purus
                                                    non. Eleifend leo nec enim pulvinar. Faucibus sit mi quam velit elementum eget eu
                                                    velit. Pulvinar quis fermentum mauris volutpat lacinia at mattis proin imperdiet.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Student Details */}
                                <div className="card mb-4 shadow-sm rounded-4 border-0">
                                    <div className="card-body">
                                        <p className="mb-4 fw-bold">Student Details</p>

                                        <div className="row mb-2">
                                            <div className="col-sm-3 small fw-medium">Student Name</div>
                                            <div className="col-sm-1">:</div>
                                            <div className="col-sm-8 small">Arjun Kumar</div>
                                        </div>

                                        <div className="row mb-2">
                                            <div className="col-sm-3 small fw-medium">Board</div>
                                            <div className="col-sm-1">:</div>
                                            <div className="col-sm-8 small">CBSE</div>
                                        </div>

                                        <div className="row mb-2">
                                            <div className="col-sm-3 small fw-medium">Class</div>
                                            <div className="col-sm-1">:</div>
                                            <div className="col-sm-8 small">10th</div>
                                        </div>

                                        <div className="row mb-2">
                                            <div className="col-sm-3 small fw-medium">School</div>
                                            <div className="col-sm-1">:</div>
                                            <div className="col-sm-8 small">Kendriya Vidyalaya</div>
                                        </div>

                                        <div className="row mb-2">
                                            <div className="col-sm-3 small fw-medium">Parent Name</div>
                                            <div className="col-sm-1">:</div>
                                            <div className="col-sm-8 small">Ravi Kumar</div>
                                        </div>

                                        <div className="row mb-2">
                                            <div className="col-sm-3 small fw-medium">Parent Mobile</div>
                                            <div className="col-sm-1">:</div>
                                            <div className="col-sm-8 small">+91 9876543210</div>
                                        </div>

                                        <div className="row mb-2">
                                            <div className="col-sm-3 small fw-medium">Student Mobile</div>
                                            <div className="col-sm-1">:</div>
                                            <div className="col-sm-8 small">+91 9123456789</div>
                                        </div>

                                        <div className="row mb-2">
                                            <div className="col-sm-3 small fw-medium">Address</div>
                                            <div className="col-sm-1">:</div>
                                            <div className="col-sm-8 small">
                                                123, 4th Street, Anna Nagar,
                                                <br />
                                                Chennai, Tamil Nadu.
                                            </div>
                                        </div>

                                        <div className="row">
                                            <div className="col-sm-3 small fw-medium">Pincode</div>
                                            <div className="col-sm-1">:</div>
                                            <div className="col-sm-8 small">600040</div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </>

    );
};

export default SalesProfile;
