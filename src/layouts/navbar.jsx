import React, { useEffect, useState } from "react";
import "../assets/styles/dashboard.css";
import { useAuth } from "../hooks/AuthContext";
import { toastSuccess } from "../utils/toast";
import { s3Bucket } from "../constant/path.jsx";
import Std_Sidebar from "./sidebar.jsx";
import { AiOutlineDashboard } from "react-icons/ai";
import {
  MdHandshake,
  MdList,
  MdKeyboardArrowDown,
  MdKeyboardArrowUp,
} from "react-icons/md";
// import favicon-old from "D:\skill_sales\Skillorea_Sales_Frontend\public\icon\favicon.png"
import faviconold from "../../public/icon/favicon-old.png"

const Navbar = ({ toggleSidebar, rewardPoint }) => {
  const { logout: authLogout } = useAuth();
  const { user, fetchUser } = useAuth();
  const [isClicked, setIsClicked] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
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

  const openLogoutModal = (e) => {
    e.preventDefault();
    setShowLogoutModal(true);
  };
  const closelogout = (e) => {
    e.preventDefault(e);
    setShowLogoutModal(false);
  };

  const closeLogoutModal = () => {
    handleLogout();
  };

  const confirmLogout = () => {
    setShowLogoutModal(false);
  };

  const handleLogout = async () => {
    try {
      setIsClicked(true);

      toastSuccess("Logout Successful");

      // Delay actual logout so toast can be seen and state stays intact
      setTimeout(async () => {
        await authLogout(); // Now user is set to null in context
        setShowLogoutModal(false);
        window.location.href = "/login";
      }, 2000); // 2 seconds delay
    } catch (error) {
      console.error("Logout failed:", error);
      toastError("Something went wrong!");
    } finally {
      // Button re-enabled after timeout
      setTimeout(() => setIsClicked(false), 2000);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <>
      {/* Desktop Navbar (no blue bg) */}
      <nav
        className="navbar navbar-expand-lg p-0 d-none d-lg-flex bg-white"
        style={{ background: "transparent" }}
      >
        <div className="container-fluid d-flex justify-content-between align-items-center px-3 ps-0">
          {/* Left side - Logo */}
          <a className="navbar-brand d-flex align-items-center img-bg me-0" href="#">
            <img
              src="/logo/new_logo_white.svg"
              alt="Dashboard Logo"
              width="180"
            />
          </a>

          {/* Right side - Profile */}
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 me-4 align-items-center">
            <li className="nav-item dropdown">
              <button
                className="d-flex align-items-center border-0 bg-transparent dropdown-css"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >

                <img
                  src={imgSrc}
                  alt="Profile"
                  className="img-fluid profile-logo me-2"
                  onError={() => setImgSrc(faviconold)} // fallback if image fails to load
                />
                {/* <MdKeyboardArrowDown className="text-dark fs-5" /> */}
              </button>
              <ul className="dropdown-menu dropdown-menu-end border-0 px-2 shadow">
                <li>
                  <a
                    className="dropdown-item py-2 fs-6 text-start fw-semibold"
                    href="/sales_profile"
                  >
                    My Profile
                  </a>
                </li>
                <li>
                  <a
                    className="dropdown-item py-2 fs-6 text-start fw-semibold"
                    href="#"
                    onClick={openLogoutModal}
                  >
                    Logout
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile / Tab Navbar (with blue bg) */}
      <nav
        className="navbar navbar-expand-lg p-0 d-flex d-lg-none"
      >
        <div className="container-fluid d-flex justify-content-between align-items-center px-3 img-bg" style={{ margin: "15px", padding: "6px", borderRadius: '40px' }}>
          {/* Left side - Logo */}
          <a className="navbar-brand d-flex align-items-center" href="#">
            <img
              src="/logo/new_logo_white.svg"
              alt="Dashboard Logo"
              width="150"
            />
          </a>

          {/* Right side - Profile + Menu */}
          <div className="d-flex align-items-center gap-2">
            <li className="nav-item dropdown list-unstyled m-0">
              <button
                className="d-flex align-items-center border-0 bg-transparent dropdown-css"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                {/* <img
                  src={`https://${s3Bucket.name}.s3.${s3Bucket.region
                    }.amazonaws.com/profile/${localStorage.getItem("image") || user?.profile_img
                    }`}
                  alt="Profile"
                  className="img-fluid profile-logo me-2"
                /> */}
              </button>
              <ul className="dropdown-menu dropdown-menu-end border-0 px-2 shadow">
                <li>
                  <a
                    className="dropdown-item py-2 fs-6 text-start fw-semibold"
                    href="/sales_profile"
                  >
                    My Profile
                  </a>
                </li>
                <li>
                  <a
                    className="dropdown-item py-2 fs-6 text-start fw-semibold"
                    href="#"
                    onClick={openLogoutModal}
                  >
                    Logout
                  </a>
                </li>
              </ul>
            </li>

            {/* Hamburger Menu */}
            <button
              className="navbar-toggler border-0 text-white"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#sidebarMenu"
              aria-controls="sidebarMenu"
            >
              <i className="fa-solid fa-bars fs-3"></i>
            </button>
          </div>
        </div>
      </nav>

      {/* Offcanvas Sidebar (Mobile / Tab only) */}
      <div
        className="offcanvas offcanvas-start"
        style={{ backgroundColor: "#070759" }}
        tabIndex="-1"
        id="sidebarMenu"
        aria-labelledby="sidebarMenuLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="sidebarMenuLabel">
            <img
              src="/logo/new_logo_white.svg"
              alt="Dashboard Logo"
              width="180"
            />
          </h5>
          <button
            type="button"
            className="btn-close text-reset"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <ul
            className="sidebar-nav nav-pills nav-stacked mt-5"
            id="menu"
            style={{ paddingLeft: 0 }}
          >
            {/* Dashboard */}
            <li>
              <a
                href="/sales_dashboard"
                className="d-flex align-items-center px-2 py-2 active"
                style={{ fontSize: "14px", gap: "6px" }}
              >
                <AiOutlineDashboard className="fs-5" />
                <span>Dashboard</span>
              </a>
            </li>

            {/* Vendor MOU */}
            <li>
              <a
                href="#"
                className="d-flex align-items-center px-2 py-2"
                style={{ fontSize: "14px", gap: "6px" }}
              >
                <MdHandshake className="fs-5" />
                <span>Vendor MOU</span>
              </a>

              <ul className="list-unstyled ms-3">
                <li>
                  <a
                    href="/sales/mou/list"
                    className="d-flex align-items-center px-2 py-2 active"
                    style={{
                      fontSize: "13px",
                      gap: "6px",
                      background: "#0d0b52",
                      borderRadius: "6px",
                    }}
                  >
                    <MdList className="fs-5" />
                    <span>MOU List</span>
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>

      {/* Logout Modal same as before */}
      {showLogoutModal && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Logout</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={confirmLogout}
                  aria-label="Close"
                ></button>
              </div>

              <div className="modal-body text-center">
                <img
                  src="/images/logout_design/logout_modal.png"
                  alt="logout"
                  className="img-fluid my-2"
                  style={{ width: "40px" }}
                />
                <p className="mb-0">You are leaving! Are you sure?</p>
              </div>

              <div className="modal-footer d-flex justify-content-center pt-3">
                <button
                  type="button"
                  onClick={confirmLogout}
                  className="btn btn-light"
                  style={{ width: "120px" }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn text-white"
                  style={{
                    width: "120px",
                    backgroundColor: "#170645",
                  }}
                  disabled={isClicked}
                >
                  {isClicked ? "Logging out..." : "Yes, Logout"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
