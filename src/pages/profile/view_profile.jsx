import React, { useEffect, useRef, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "../../layouts/navbar.jsx";
import Std_Sidebar from "../../layouts/sidebar.jsx";
import "../../assets/styles/dashboard.css";
import { Tab, Nav, Row, Col, Button, Modal } from "react-bootstrap";
import {
  FaRegImage,
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaUser,
  FaUniversity,
  FaEdit,
  FaCopy,
  FaShareAlt,
} from "react-icons/fa";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { update_pic } from "../../api_services/sales/apiService.js";
import { toastError, toastSuccess } from "../../utils/toast.js";
import { s3Bucket } from "../../constant/path.jsx";
// import faviconold from "../../public/icon/favicon-old.png"
import faviconold from "../../../public/icon/favicon-old.png"


const SalesProfile = () => {
  const [is_image_uploading, setIsImageUploading] = useState(false);
  const [imageError, setImageError] = useState("");

  const [previewUrl, setPreviewUrl] = useState(null);

  const [selectupdate, setSelectUpdate] = useState(false);
  const { fetchUser } = useAuth();
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const { user } = useAuth();
  const [isToggled, setIsToggled] = React.useState(false);
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };
  const [activeTab, setActiveTab] = useState("personal");

  const referralLink = "https://www.skillorea.test.ktig.info/";

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    alert("Link copied!");
  };

  const [imgSrc, setImgSrc] = useState(() => {
    const storedImage = localStorage.getItem("image");
    const userImage = user?.profile_img;

    // Check if storedImage or userImage is non-empty and valid
    if (storedImage && storedImage.trim() !== "") {
      return `https://${s3Bucket.name}.s3.${s3Bucket.region}.amazonaws.com/profile/${storedImage}`;
    } else if (userImage && userImage.trim() !== "") {
      return `https://${s3Bucket.name}.s3.${s3Bucket.region}.amazonaws.com/profile/${userImage}`;
    } else {
      return faviconold;
    }
  });

  const [showModal, setShowModal] = useState(false);
  const [currentImage, setCurrentImage] = useState("");
  const [setlectedImage, setSelectedImage] = useState("");
  const handleViewImage = (imgUrl) => {
    setCurrentImage(imgUrl);
    setShowModal(true);
  };

  const [showTooltip, setShowTooltip] = useState(false);

  const toggleTooltip = () => {
    setShowTooltip(!showTooltip);
  };

  const [showUploadModal, setShowUploadModal] = useState(false);

  const [previewImage, setPreviewImage] = useState(null);
  const [tempImage, setTempImage] = useState(null);
  const fileInputRef = useRef();
  const [fileInputKey, setFileInputKey] = useState(Date.now());

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setFileError("");
      setTempImage(file);
      setPreviewImage(url);
    }
  };

  const handleRemovePreview = () => {
    setTempImage(null);
    setPreviewImage(null);
    setFileInputKey(Date.now());
  };

  const handleClose = () => {
    handleRemovePreview();
    setShowUploadModal(false);
  };

  const upload_profile_image = () => {
    if (!tempImage) return;
    const formData = new FormData();
    formData.append("image", tempImage);
    // your upload API call logic
    // on success:
    setShowUploadModal(false);
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedImage(file);

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleImageUpdate = async () => {
    console.log("temp", tempImage);
    if (!tempImage) {
      setFileError("Please select a valid image to upload.");
      return;
    }
    setFileError("");

    setIsImageUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", tempImage); // ← Change from selectedFile to tempImage
      formData.append("id", user?._id);

      const response = await update_pic(formData);
      const { message, statusCode } = response.data;

      if (statusCode === 201) {
        toastSuccess(message);
        fetchUser();
        setShowUploadModal(false);
        setPreviewImage(null);
        setTempImage(null); // ← Clear tempImage instead of selectedFile
      } else {
        toastError(message);
      }
    } catch (error) {
      toastError("Something went wrong while uploading the image.");
      console.error("Image Upload Error:", error);
    } finally {
      setIsImageUploading(false);
    }
  };

  console.log(user);

  const toTitleCase = (str) =>
    str
      .replace(/([A-Z])/g, " $1") // Insert space before capital letters
      .replace(/_/g, " ") // Replace underscores with space
      .replace(/\s+/g, " ") // Remove extra spaces
      .trim()
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Std_Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid py-4">
            <h5 className="fw-bold mb-3">My Profile</h5>
            <div
              className="p-4 rounded shadow-sm d-flex align-items-center"
              style={{
                backgroundImage: 'url("/banner/banner-image.png")',
                height: "280px",
                backgroundPosition: "center",
              }}
            >
              <div className="d-flex align-items-center">
                <div className="position-relative d-inline-block">
                  <img
                    src={imgSrc}
                    alt="Profile"
                    className="img-fluid profile-logo me-2"
                    onError={() => setImgSrc(faviconold)} // fallback if image fails to load
                  />
                  <button
                    className="btn btn-light position-absolute"
                    style={{
                      bottom: 0,
                      right: 0,
                      borderRadius: "50%",
                      padding: "6px 10px",
                      boxShadow: "0 0 5px rgba(0,0,0,0.1)",
                    }}
                    onClick={() => setShowUploadModal(true)}
                  >
                    <i className="fas fa-edit fs-6"></i>
                  </button>
                </div>

                <div className="ms-4">
                  <h4 className="mb-0 fw-bold">{user?.parentName}</h4>
                  {/* <small>Lorem Ipsum</small> */}
                </div>
              </div>
            </div>
            <Modal
              show={showUploadModal}
              onHide={() => setShowUploadModal(false)}
              centered
            >
              <Modal.Header closeButton>
                <Modal.Title>Upload Image</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <input
                  key={fileInputKey}
                  type="file"
                  id="fileInput"
                  ref={fileInputRef}
                  accept="image/jpeg, image/png, image/jpg"
                  className="form-control"
                  onChange={handleFileChange}
                />
                {fileError && (
                  <div className="invalid-feedback d-block mt-1">
                    {fileError}
                  </div>
                )}
                {/* Preview + Remove Button */}
                {previewImage && (
                  <div className="mt-3 text-center">
                    <img
                      src={previewImage}
                      alt="Preview"
                      style={{
                        maxWidth: "200px",
                        borderRadius: "8px",
                        objectFit: "cover",
                      }}
                    />
                    <br />
                    <button
                      type="button"
                      className="btn btn-sm btn-danger mt-2"
                      onClick={handleRemovePreview}
                      disabled={is_image_uploading}
                    >
                      Remove Image
                    </button>
                  </div>
                )}
              </Modal.Body>
              <Modal.Footer className="d-flex justify-content-center">
                <Button
                  style={{
                    padding: "10px 0",
                    width: "120px",
                    backgroundColor: "white",
                    color: "#111",
                    border: "1px solid #d1d5db",
                    borderRadius: "4px",
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                  onClick={handleClose}
                  disabled={is_image_uploading}
                >
                  Cancel
                </Button>
                <Button
                  style={{
                    // padding: "10px 0",
                    padding: "10px 16px",
                    // width: "120px",
                    backgroundColor: "#06103B",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                  onClick={handleImageUpdate}
                  disabled={is_image_uploading}
                >
                  {is_image_uploading ? "Processing Please wait..." : "Upload"}
                </Button>
              </Modal.Footer>
            </Modal>
            {/* Tabs */}
            <Tab.Container
              activeKey={activeTab}
              onSelect={(k) => setActiveTab(k)}
            >
              <Nav variant="tabs" className="mt-4 custom-tabs">
                <Nav.Item>
                  <Nav.Link
                    eventKey="personal"
                    className="d-flex align-items-center gap-2"
                  >
                    <FaUser /> Personal Information
                  </Nav.Link>
                </Nav.Item>
              </Nav>
              <Row>
                <Col xl={8}>
                  <Tab.Content className="pt-4">
                    {/* PERSONAL INFO */}
                    <Tab.Pane eventKey="personal">
                      {/* <div className="d-flex align-items-center mb-3">
                      <strong className="me-2">Personal Information</strong>
                      <FaEdit className="text-muted" />
                    </div> */}

                      <div className="row g-3">
                        {[
                          {
                            label: "Executive Name",
                            value: user?.firstName + " " + user?.lastName,
                          },
                          { label: "Email Id", value: user?.email },
                          {
                            label: "Mobile Number",
                            value: `+91 ${user?.phoneNumber}`,
                          },
                        ].map((item, idx) => (
                          <div className="col-md-4" key={idx}>
                            <label
                              className="form-label small fw-semibold"
                              style={{ color: "#939393" }}
                            >
                              {item.label}
                            </label>
                            <input
                              type="text"
                              className="form-control fw-medium small"
                              style={{ color: "#939393" }}
                              value={item.value}
                              readOnly
                            />
                          </div>
                        ))}
                      </div>
                    </Tab.Pane>

                    {/* BANK INFO */}
                  </Tab.Content>
                </Col>
              </Row>
            </Tab.Container>

            {/* === INTERNAL CSS === */}
            <style>{`
        .edit-icon-btn {
          position: absolute;
          bottom: 0;
          right: 10px;
          transform: translateY(30%);
          background: #070759;
          color: #fff;
          border: none;
          border-radius: 50%;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .edit-icon-btn:hover {
          background: #070759;
        }

        .custom-tabs .nav-link {
          border: none !important;
          color: #939393;
          font-weight: 500;
          background-color: transparent !important;
        }

        .custom-tabs .nav-link.active {
          color: #070759 !important;
          font-weight: bold;
        }

        .custom-tabs .nav-link:hover {
          color: #000;
        }

        .profile-img {
          position: relative;
        }
      `}</style>
          </div>
        </div>
      </div>
    </div>
  );
};
export default SalesProfile;
