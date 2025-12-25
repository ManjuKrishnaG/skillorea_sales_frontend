import React, { useEffect, useState } from "react";
import "../../assets/styles/dashboard.css";
import Navbar from "../../layouts/navbar";
import Sidebar from "../../layouts/sidebar";
// import { Clock, Calendar, CalendarRange, CalendarDays } from "lucide-react";
import { motion } from "framer-motion";
import { Table, Button, Form, Modal } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaCalendarAlt } from "react-icons/fa";
import { BsCalendarDay, BsCalendarMonth } from "react-icons/bs";
import { TbCalendarTime } from "react-icons/tb"; // alternative for yearly count
import { useAuth } from "../../hooks/AuthContext";
import Total_Count from "../../assets/images/icons/total-count.png";
import Today_Count from "../../assets/images/icons/today-count.png";
import Monthly_Count from "../../assets/images/icons/monthly-count.png";
import Yearly_Count from "../../assets/images/icons/yearly-count.png";
import {
  dashboard_widgets,
  fetchMouList,
  vendors_added,
} from "../../redux/mou/mouSlice";
import { useDispatch, useSelector } from "react-redux";
import Dashboard_graph from "../../components/Dashboard_graph";

const SalesDashboard = () => {
  const [isToggled, setIsToggled] = React.useState(false);
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };
  const { user } = useAuth();
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const dispatch = useDispatch();
  // Handlers
  const handleEditClose = () => setShowEdit(false);
  const handleEditShow = () => setShowEdit(true);

  const handleDeleteClose = () => setShowDelete(false);
  const handleDeleteShow = () => setShowDelete(true);

  const { dashboard_widgets_data, mouList } = useSelector((state) => state.mou);

  useEffect(() => {
    dispatch(dashboard_widgets());
  }, []);

  useEffect(() => {
    dispatch(fetchMouList({ limit: 5 }));
  }, []);

  const stats = [
    {
      title: "Total Count",
      value: `${dashboard_widgets_data?.totalCount || 0}`,
      change: `${dashboard_widgets_data?.totalCount || 0}`,
      isPositive: true,
      name : "Total",
      icon: (
        <img
          src={Total_Count}
          alt="Total Count"
          style={{ width: 20, height: 20 }}
        />
      ),
      iconBg: "#e6eafd",
    },
    {
      title: "Today Count",
      value: `${dashboard_widgets_data?.todayCount || 0}`,
      change: `${dashboard_widgets_data?.progress?.todayProgress > 0 ? "+" : ""}${dashboard_widgets_data?.progress?.todayProgress || 0}%`,
      isPositive: (dashboard_widgets_data?.progress?.todayProgress || 0) > 0,
      name : "Today",
      icon: (
        <img
          src={Today_Count}
          alt="Today Count"
          style={{ width: 20, height: 20 }}
        />
      ),
      iconBg: "#e1f0ed",
    },
    {
      title: "Monthly Count",
      value: `${dashboard_widgets_data?.monthCount || 0}`,
      change: `${dashboard_widgets_data?.progress?.monthProgress > 0 ? "+" : ""}${dashboard_widgets_data?.progress?.monthProgress || 0}%`,
      isPositive: (dashboard_widgets_data?.progress?.monthProgress || 0) > 0,
      name : "Month",

      icon: (
        <img
          src={Monthly_Count}
          alt="Monthly Count"
          style={{ width: 20, height: 20 }}
        />
      ),
      iconBg: "#f7e2e7",
    },
    {
      title: "Yearly Count",
      value: `${dashboard_widgets_data?.yearCount || 0}`,
      change: `${dashboard_widgets_data?.progress?.yearProgress >= 0 ? "+" : ""}${dashboard_widgets_data?.progress?.yearProgress || 0}%`,
      isPositive: (dashboard_widgets_data?.progress?.yearProgress || 0) > 0,
      name : "Year",

      icon: (
        <img
          src={Yearly_Count}
          alt="Yearly Count"
          style={{ width: 20, height: 20 }}
        />
      ),
      iconBg: "#f9f3e6",
    },
  ];

  return (
    <>
      <div className="dashboard">
        <Navbar toggleSidebar={toggleSidebar} />
        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="container-fluid p-4 min-vh-100">
              <div className="row g-4">
                {stats.map((item, index) => (
                  <div className="col-md-3" key={index}>
                    <div className="card shadow-sm border-0 rounded-3 h-100">
                      <div className="card-body d-flex flex-column">
                        {/* Icon + Title */}
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <div
                            className="d-flex align-items-center justify-content-center rounded-circle"
                            style={{
                              width: "40px",
                              height: "40px",
                              backgroundColor: item.iconBg,
                            }}
                          >
                            {item.icon}
                          </div>
                          <span className="fw-semibold text-secondary">
                            {item.title}
                          </span>
                        </div>

                        {/* Value */}
                        <h5 className="fw-bold mb-2">{item.value}</h5>

                        {/* Change */}
                        <small
                          className="fw-semibold"
                          style={{
                            color: item.isPositive ? "#27C153" : "#dc3545",
                          }}
                        >
                          {/* {item.isPositive ? "↑" : "↓"} {item.change} */}
                          {/* <span className="text-muted ms-1">{item.name}</span> */}
                        </small>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dashboard Graph */}
              <div className="mt-3">
                <Dashboard_graph />

                {/* End of Dashboard Graph */}
                <div className="mt-2">
                  <div className="d-flex justify-content-between">
                    <p
                      className="fw-bold text-uppercase mb-0"
                      style={{ color: "#070759" }}
                    >
                      mou list
                    </p>

                    <Link
                      to="/sales/mou/list"
                      className=" small fw-semibold text-decoration-none"
                      style={{
                        padding: "7px 18px",
                        backgroundColor: "#06103B",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        fontSize: "13px",
                        fontWeight: "500",
                        cursor: "pointer",
                      }}
                    >
                      View More
                    </Link>
                  </div>
                  <div
                    className="table-responsive overflow-hidden rounded-bottom-4 rounded-top-3 mt-2 border"
                    style={{ background: "#f7f7fb" }}
                  >
                    <Table
                      responsive
                      className="custom-table mb-0 rounded-bottom table table-striped rounded-top-3"
                    >
                      <thead
                        className="small rounded-0"
                        style={{
                          // background: "linear-gradient(90deg, #e7e8f9, #f1f2fb)",
                          backgroundColor: "#fff",
                          color: "#333",
                        }}
                      >
                        <tr>
                          <th>S.No</th>
                          <th>Date</th>
                          <th>Academy Name</th>
                          <th>Designation</th>
                          <th>Phone Number</th>
                          <th>Email ID</th>
                          {/* <th>Address</th> */}
                        </tr>
                      </thead>
                      <tbody>
                        {mouList?.length === 0 ? (
                          <tr>
                            <td colSpan="5" className="text-center py-2">
                              No data
                            </td>
                          </tr>
                        ) : (
                          mouList?.map((mou, index) => (
                            <tr key={mou._id}>
                              <td className="px-3 py-3">{index + 1}</td>
                              <td className="px-3 py-3">{mou.date}</td>
                              <td className="px-3 py-3">{mou.academy_name}</td>
                              <td className="px-3 py-3">{mou.designation}</td>
                              <td className="px-3 py-3">
                                +91 {mou.mobile_number}
                              </td>
                              <td className="px-3 py-3">{mou.email}</td>
                              {/* <td className="px-3 py-3">{mou.address}</td> */}
                            </tr>
                          ))
                        )}
                      </tbody>
                    </Table>
                  </div>
                </div>
              </div>
              {/* Table */}
            </div>
          </div>
        </div>
      </div>

      <Modal show={showEdit} onHide={handleEditClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Branch Name</Form.Label>
              <Form.Control type="text" placeholder="Enter branch name" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control type="text" placeholder="Enter phone number" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control type="text" placeholder="Enter address" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer
          style={{ display: "flex", justifyContent: "center", gap: "12px" }}
        >
          <div>
            <button
              type="submit"
              style={{
                padding: "10px 0",
                width: "120px",
                backgroundColor: "#06103B",
                color: "white",
                border: "none",
                borderRadius: "4px",
                fontSize: "14px",
                fontWeight: "500",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </Modal.Footer>
      </Modal>

      {/* Delete Modal */}
      <Modal show={showDelete} onHide={handleDeleteClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Delete Confirmation</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center">
          Are you sure you want to delete this record? This action cannot be
          undone.
        </Modal.Body>
        <Modal.Footer
          style={{ display: "flex", justifyContent: "center", gap: "12px" }}
        >
          <Button
            type="button"
            style={{
              padding: "10px 0",
              width: "120px",
              backgroundColor: "white",
              color: "#111",
              border: "1px solid #d1d5db",
              borderRadius: "4px",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "	pointer",
            }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            style={{
              padding: "10px 0",
              width: "120px",
              backgroundColor: "#E51414",
              color: "white",
              border: "none",
              borderRadius: "4px",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer",
            }}
          >
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
      <style>{`
     .table-striped tr:nth-child(even) {
  background-color: #e6eafd;
}
     .table-striped tr:nth-child(odd) {
  background-color: #fff;
}

      `}</style>
    </>
  );
};
export default SalesDashboard;
