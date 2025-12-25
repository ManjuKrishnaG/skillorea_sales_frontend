import React, { useState, useEffect } from "react";
import "../assets/styles/dashboard.css";
import { AiOutlineDashboard } from "react-icons/ai";
import {
  MdHandshake,
  MdList,
  MdKeyboardArrowDown,
  MdKeyboardArrowUp,
} from "react-icons/md";
import { Link } from "react-router-dom";

const Std_Sidebar = ({ isToggled }) => {
  const currentPath = window.location.pathname;

  const menuItems = [
    {
      label: "Dashboard",
      path: "/sales_dashboard",
      icon: <AiOutlineDashboard className="ms-1 fs-5" />,
    },
    {
      label: "Vendor MOU",
      key: "vendor_mou",
      icon: <MdHandshake className="ms-1 fs-5" />,
      hasDropdown: true,
      subItems: [
        {
          label: "MOU List",
          path: "/sales/mou/list",
          icon: <MdList className="ms-1 fs-5" />,
        },
      ],
    },
  ];

  // Initialize dropdowns that should be open if subpath is active
  const getInitialDropdownState = () => {
    const openState = {};
    menuItems.forEach((item) => {
      if (item.hasDropdown) {
        openState[item.key] = item.subItems.some(
          (sub) => currentPath === sub.path
        );
      }
    });
    return openState;
  };

  const [openDropdowns, setOpenDropdowns] = useState(getInitialDropdownState);

  const isActive = (path) => currentPath === path;

  const toggleDropdown = (key) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div id="sidebar-wrapper" className={isToggled ? "sidebar-open" : ""}>
        <ul className="sidebar-nav nav-pills nav-stacked" id="menu">
        {menuItems.map((item, index) => {
          const isDropdownActive =
            item.hasDropdown && item.subItems.some((sub) => isActive(sub.path));
          return (
            <React.Fragment key={index}>
              <li
                className={
                  (isActive(item.path) || isDropdownActive) && !item.hasDropdown
                    ? "active"
                    : ""
                }
              >
                {item.hasDropdown ? (
                  <a
                    style={{ cursor: "pointer" }}
                    className={`d-flex align-items-center justify-content-between ${
                      isDropdownActive ? "active" : ""
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      toggleDropdown(item.key);
                    }}
                  >
                    <div className="d-flex align-items-center">
                      {item.icon}
                      <span data-translate style={{ fontSize: "13px" }}>
                        {item.label}
                      </span>
                    </div>
                    {openDropdowns[item.key] ? (
                      <MdKeyboardArrowUp className="fs-6" />
                    ) : (
                      <MdKeyboardArrowDown className="fs-6" />
                    )}
                  </a>
                ) : (
                  <Link
                    to={item.path}
                    className={`d-flex align-items-center ${
                      isActive(item.path) ? "active" : ""
                    }`}
                  >
                    {item.icon}
                    <span data-translate>{item.label}</span>
                  </Link>
                )}
              </li>

              {/* Render sub-items if dropdown is open */}
              {item.hasDropdown && openDropdowns[item.key] && (
                <div className="submenu">
                  {item.subItems.map((subItem, subIndex) => (
                    <li
                      key={subIndex}
                      className={`sub-item ${
                        isActive(subItem.path) ? "active" : ""
                      }`}
                    >
                      <Link
                        to={subItem.path}
                        className="d-flex align-items-center ps-4"
                      >
                        {subItem.icon}
                        <span data-translate>{subItem.label}</span>
                      </Link>
                    </li>
                  ))}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </ul>
    </div>
  );
};

export default Std_Sidebar;
