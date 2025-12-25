import React, { useEffect, useRef, useState } from "react";
import Navbar from "../../layouts/navbar";
import Sidebar from "../../layouts/sidebar"
import "../../assets/styles/dashboard.css";
import Select from "react-select";
import { Modal, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/AuthContext.jsx";
// import { toastSuccess, toastError } from "../../utils/toastUtils";
import { useDispatch, useSelector } from "react-redux";
// import {vendor_mou_new_form} from "../../redux/super_admin/vendorSlice.js"
import { toastError, toastSuccess } from "../../utils/toast.js";
import { vendor_mou_new_form } from "../../redux/mou/mouSlice.js";
import { Underline } from "./mou_detail_list.jsx";
import { useFormik } from "formik";
import { createMOUValidationSchema } from "../../utils/validationSchemas.js";
import CreatableSelect from 'react-select/creatable';
import * as Yup from 'yup';


const MyVerticallyCenteredModal = (props) => {
  const { formValues, onHide, isSubmitting, onSubmit, showAddButton = false, modalType = "Submit", ...modalProps } = props;

  return (
    <Modal
      {...modalProps}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton></Modal.Header>
      <Modal.Body>
        <div
          id="mou-content"
          className="bg-white px-3 mt-4"
          style={{
            fontFamily: "Times New Roman, serif",
            fontSize: "12pt",
            lineHeight: "1.6",
            maxHeight: "70vh",
            overflowY: "auto",
          }}
        >
          <div className="text-center mb-5">
            <div className="fw-bold fs-5 mb-3">
              MEMORANDUM OF UNDERSTANDING (MOU)
            </div>
            <div className="fw-bold fs-5 mb-2">BETWEEN</div>
            <div className="fw-bold fs-5 mb-2">
              BR ACADEMY PRIVATE LTD, COIMBATORE
            </div>
            <div className="fw-bold fs-5 mb-2">AND</div>
            <div className="my-4 text-center">
              <span className="fw-bold">
                -----------------------------------------------
              </span>
            </div>
          </div>

          <div className="text-center fw-bold fs-5 mb-4">
            MEMORANDUM OF UNDERSTANDING
          </div>

          {/* Section 1 */}
          <div className="mb-4">
            <div className="fw-bold mb-3">1. Parties</div>
            <p>
              This MoU is made on this <Underline width="30px">{formValues.date ? new Date(formValues.date).getDate() : "24"}</Underline>{" "}
              day of <Underline width="80px">{formValues.date ? new Date(formValues.date).toLocaleString('default', { month: 'long' }) : "July"}</Underline>, {formValues.date ? new Date(formValues.date).getFullYear() : "2025"} between the
              following parties:-
            </p>
            <p>
              BR Academy Private Ltd., an educational technology company focused
              on providing Sports & Arts education and training programs for
              school children, with its principal place of business at RSV
              Towers, 1247 Mettupalayam Road, Near Saibaba Temple, Coimbatore.
              641 043 hereinafter referred to as "EduTech".
            </p>
            <p>
              <Underline width="300px">{formValues.academy_name || "XYZ Sports Academy"}</Underline>, an
              organization that owns and operates sports, arts training
              facilities, coaching staff, and related services, with its
              principal place of business at{" "}
              <Underline width="300px">
                {formValues.address || "No.45, North Street, Chennai - 600001"}
              </Underline>{" "}
              <Underline width="300px">{formValues.academy_name || "XYZ Academy"}</Underline>{" "}
              <Underline width="300px">{formValues.email || "xyzacademy@email.com"}</Underline>,
              hereinafter referred to as "Sports Platform".
            </p>
          </div>

          {/* Section 2 */}
          <div className="mb-4">
            <div className="fw-bold mb-3">2. Purpose</div>
            <p>
              The purpose of this MoU is to establish a collaborative
              partnership to promote and deliver{" "}
              <strong>sports education and Arts activities</strong> through the{" "}
              <strong>Skillorea™ App</strong>, using the Sports Platform's
              physical infrastructure and coaching expertise.
            </p>
            <ul>
              <li>
                Develop and deliver blended sports and Arts training programs
                (on-field training).
              </li>
              <li>
                Provide access to quality coaches, Sports & Arts facilities, and
                resources for school students.
              </li>
              <li>
                Promote physical education, fitness, and sports and Arts skills
                among school children.
              </li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="mb-4">
            <div className="fw-bold mb-3">3. Scope of Collaboration</div>
            <p className="fw-bold">BR Academy shall:</p>
            <ul>
              <li>
                Provide leads through digital mode to access your sports and
                Arts academy.
              </li>
              <li>
                Facilitate online registration, scheduling, and progress
                tracking for students.
              </li>
              <li>
                Promote programs through its Skillorea™ App and other channels.
              </li>
            </ul>
            <p className="fw-bold">Sports & Arts Platform shall:</p>
            <ul>
              <li>
                Provide qualified coaches and trainers for on-field sessions.
              </li>
              <li>
                Make sports grounds, equipment, and facilities available as
                scheduled.
              </li>
              <li>
                Ensure safety and well-being of students during physical
                activities.
              </li>
              <li>
                Medical expenses for members during visits will be borne by the
                sending party.
              </li>
            </ul>
            <p className="fw-bold">Both Parties shall:</p>
            <ul>
              <li>Conduct regular assessments and feedback.</li>
              <li>Organize competitions, camps, and events mutually.</li>
              <li>Resolve disputes amicably through consultations.</li>
            </ul>
          </div>

          {/* Section 4 */}
          <div className="mb-4">
            <div className="fw-bold mb-3">4. Financial Arrangement</div>
            <ul>
              <li>Rs.100 per student per visit (1 hour/day, 20 hrs/month).</li>
              <li>Marketing and other expenses will not be deducted.</li>
              <li>
                Monthly settlements by 10<sup>th</sup> through electronic mode.
              </li>
            </ul>
          </div>

          {/* Section 5 */}
          <div className="mb-4">
            <div className="fw-bold mb-3">5. Confidentiality</div>
            <p>
              Parties will maintain confidentiality regarding data, content, and
              finances during the MoU.
            </p>
          </div>

          {/* Section 6 */}
          <div className="mb-4">
            <div className="fw-bold mb-3">6. Duration and Termination</div>
            <ul>
              <li>Valid for 3 years from signing date.</li>
              <li>60 days' notice for termination by either party.</li>
              <li>Immediate termination on legal/material breach.</li>
            </ul>
          </div>

          {/* Section 7 */}
          <div className="mb-4">
            <div className="fw-bold mb-3">7. General Provisions</div>
            <ul>
              <li>
                This MoU shows intent but is not legally binding except
                confidentiality & financial terms.
              </li>
              <li>
                Any additional operational or licensing agreements will be made
                separately.
              </li>
            </ul>
          </div>

          {/* Signatures */}
          <div className="mt-5">
            <div className="fw-bold mb-4">Signed by:</div>

            <div className="mb-5">
              <div className="fw-bold mb-2">For BR Academy Private Ltd:</div>
              <div>Name: Vimalakannan N</div>
              <div>Designation: Director</div>
              <div>
                Signature: <Underline width="200px" />
              </div>
              <div>
                Date: <Underline width="200px">{formValues.date || "24/07/2025"}</Underline>
              </div>
            </div>

            <div>
              <div className="fw-bold mb-2">For Sports or Arts Academy:</div>
              <div>
                Academy Name: <Underline width="300px">{formValues.academy_name || "XYZ Academy"}</Underline>
              </div>
              <div>
                Signing Authority Name:{" "}
                <Underline width="300px">{formValues.signingAuthority_Name || "Mr. Rajesh Kumar"}</Underline>
              </div>
              <div>
                Designation:{" "}
                <Underline width="300px">{formValues.designation || "Founder & Head Coach"}</Underline>
              </div>
              <div>
                Signature: <Underline width="200px" />
              </div>
              <div>
                Date: <Underline width="200px">{formValues.date || "24/07/2025"}</Underline>
              </div>
              <div>
                Mobile No: <Underline width="200px">{formValues.mobile_number || "9876543210"}</Underline>
              </div>
              <div>
                Email ID:{" "}
                <Underline width="250px">{formValues.email || "xyzacademy@email.com"}</Underline>
              </div>
            </div>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        {modalType === "Submit" && (
          <div className="d-flex justify-content-center gap-3 w-100">
            {/* Cancel Button */}
            <button
              onClick={onHide}
              disabled={isSubmitting}
              className="small text-decoration-none rounded-2 py-1 small fw-semibold"
              style={{
                backgroundColor: "red",
                color: "white",
                border: "none",
                borderRadius: "4px",
                fontSize: "14px",
                fontWeight: "500",
                cursor: isSubmitting ? "not-allowed" : "pointer",
                padding: "10px 16px",
                opacity: isSubmitting ? 0.6 : 1,
              }}
            >
              <span data-translate>Cancel</span>
            </button>

            {/* Confirm Button */}
            <button
              disabled={isSubmitting}
              onClick={onSubmit}
              className="small text-decoration-none rounded-2 py-1 small fw-semibold"
              style={{
                backgroundColor: "#06103B",
                color: "white",
                border: "none",
                borderRadius: "4px",
                fontSize: "14px",
                fontWeight: "500",
                cursor: isSubmitting ? "not-allowed" : "pointer",
                padding: "10px 16px",
                opacity: isSubmitting ? 0.6 : 1,
              }}
            >
              <span data-translate>{isSubmitting ? "Submitting..." : "Submit"}</span>
            </button>
          </div>
        )}
      </Modal.Footer>
    </Modal>
  );
};

const Mou_Add_Form = () => {
  const [isModalSubmitting, setIsModalSubmitting] = useState(false);

  const [isClicked, setIsClicked] = useState(false)
  const dispatch = useDispatch();
  const [modalShow, setModalShow] = useState(false)
  const [isToggled, setIsToggled] = useState(false);
  const [signaturePreview, setSignaturePreview] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();
  const [agreeChecked, setAgreeChecked] = useState(false);
  const { add_form_loading } = useSelector((state) => state.mou)
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  // Get current date in YYYY-MM-DD format
  const getCurrentDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const handleSignatureUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setSignaturePreview(imageUrl);
    }
  };

  const [showModal, setShowModal] = useState(false);

  // Enhanced validation schema
  const enhancedValidationSchema = Yup.object({
    date: Yup.string().required("Date is required"),
    academy_name: Yup.string()
      .required("Academy name is required")
      .min(3, "Academy name must be at least 3 characters"),
    signingAuthority_Name: Yup.string()
      .required("Signing authority name is required")
      .min(3, "Signing authority name must be at least 3 characters"),
    designation: Yup.string()
      .required("Designation is required")
      .min(3, "Designation must be at least 3 characters"),
    mobile_number: Yup.string()
      .required("Mobile number is required")
      .matches(/^[6-9]\d{9}$/, "Mobile number must be 10 digits and start with 6,7,8, or 9"),
    email: Yup.string()
      .required("Email is required")
      .email("Please enter a valid email address"),
    address: Yup.string()
      .required("Address is required")
      .min(10, "Address must be at least 10 characters"),
    sports_type: Yup.array()
      .min(1, "At least one sports type is required")
      .required("Sports type is required"),
    terms: Yup.boolean()
      .oneOf([true], "You must accept the Terms & Conditions and Privacy Policy")
      .required("You must accept the Terms & Conditions and Privacy Policy"),
    refered_by_name: Yup.string().optional(),
    organization: Yup.string().optional(),
  });

  const formik = useFormik({
    initialValues: {
      date: getCurrentDate(),
      organization: "",
      academy_name: "",
      signingAuthority_Name: "",
      designation: "",
      mobile_number: "",
      email: "",
      refered_by_name: "",
      address: "",
      sports_type: [],
      terms: false,
    },
    validationSchema: enhancedValidationSchema,
    onSubmit: (values) => {
      console.log("Form submitted:", values);
      setShowModal(true); // Just show modal, don't wait for async
    },
  });

  const handleClose = () => setShowModal(false);



  console.log(formik.errors, formik.isValid);

  const sportsOptions = [
    "Football", "Cricket", "Basketball", "Volleyball", "Tennis", "Badminton",
    "Hockey", "Baseball", "Table Tennis", "Rugby", "Kabaddi", "Boxing",
    "Wrestling", "Swimming", "Athletics", "Cycling", "Gymnastics", "Golf",
    "Chess", "Carrom", "Shooting", "Archery", "Fencing", "Weightlifting",
    "Squash", "Skating", "Surfing", "Rowing", "Kayaking", "Sailing",
    "Martial Arts", "Taekwondo", "Judo", "Karate", "Esports", "Handball",
    "Snooker", "Polo", "Ice Hockey", "Softball", "Motorsport"
  ].map(sport => ({ value: sport, label: sport }));

  const getAllSelectedSports = (formikValues) => {
    const selectedSports = formikValues.sports_type || [];
    const otherSports = formikValues.other_sports
      ? formikValues.other_sports.split(',').map(sport => sport.trim()).filter(Boolean)
      : [];

    // Remove "Other" from the main list and add the custom sports
    const mainSports = selectedSports.filter(sport => sport !== "Other");
    return [...mainSports, ...otherSports];
  };




  const handleSubmit = async () => {
    setIsModalSubmitting(true); // ✅ Use your own state

    try {
      const formData = new FormData();
      formData.append("date", formik.values.date);
      formData.append("organization", formik.values.organization);
      formData.append("academy_name", formik.values.academy_name);
      formData.append("signingAuthority_Name", formik.values.signingAuthority_Name);
      formData.append("designation", formik.values.designation);
      formData.append("mobile_number", formik.values.mobile_number);
      formData.append("email", formik.values.email);
      formData.append("address", formik.values.address);
      formData.append("user_id", user?.id || "");
      formData.append("refered_by_name", formik.values.refered_by_name || "");
      formData.append("refered_by_academyname", formik.values.refered_by_academyname || "");
      formik.values.sports_type.forEach((sport, i) => {
        formData.append(`sports_type[${i}]`, sport);
      });

      const response = await dispatch(vendor_mou_new_form(formData));

      if (response.meta.requestStatus === 'fulfilled') {
        const { statusCode, message, data } = response.payload.data;

        if (statusCode === 201) {
          toastSuccess(message);
          setTimeout(() => {
            handleClose();
            navigate("/sales/mou/preview", {
              state: {
                pdfUrl: data.pdfLink,
              },
            });
          }, 2000);
        } else if (statusCode >= 400) {
          toastError(message || "Something went wrong while creating MoU.");
        } else {
          toastError(message || "Request completed with unexpected status");
        }

      } else if (response.meta.requestStatus === 'rejected') {
        const errorPayload = response.payload || response.error;
        const errorMessage =
          errorPayload?.message ||
          errorPayload?.data?.message ||
          errorPayload?.response?.data?.message ||
          errorPayload?.error?.message ||
          response.error?.message;

        toastError(errorMessage || "Something went wrong while creating MoU.");
      } else {
        toastError("Unexpected response received. Please verify the operation.");
      }

    } catch (error) {
      console.error("API error:", error);

      if (error.name === 'NetworkError' || error.message?.includes('network')) {
        toastError("Network error. Please check your internet connection.");
      } else if (error.name === 'TimeoutError') {
        toastError("Request timeout. Please try again.");
      } else {
        toastError("Something went wrong while creating MoU. Please try again.");
      }

    } finally {
      handleClose();
      setIsModalSubmitting(false); // ✅ Reset when done
    }
  };


  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="d-flex align-items-center justify-content-between mb-4">
                <h5 className="fw-bold">
                  MEMORANDUM OF UNDERSTANDING (MOU) Form
                </h5>
                <Link
                  to="/sales/mou/list"
                  className="small text-decoration-none rounded-2 py-1 small fw-semibold"
                  style={{ color: "#170645" }}
                >
                  <span data-translate>
                    <i class="fa-solid fa-arrow-left me-1"></i> Back
                  </span>
                </Link>
              </div>

              <form onSubmit={formik.handleSubmit}>
                <div className="row gy-3">
                  {[
                    { label: "Date", key: "date", type: "date", immutable: true },
                    { label: "Sports Type", key: "sports_type" },
                    { label: "Academy or Organization Name", key: "academy_name" },
                    { label: "Signing Authority Name", key: "signingAuthority_Name" },
                    { label: "Designation", key: "designation" },
                    { label: "Mobile Number", key: "mobile_number" },
                    { label: "Email Address", key: "email" },
                    { label: "Refered By Name or Academy Name", key: "refered_by_name" },
                  ].map((field, i) => (
                    <div className="col-7 d-flex align-items-center" key={i}>
                      <label className="form-label col-4 fw-semibold small">
                        {field.label}
                        {field.label !== "Refered By Name or Academy Name" &&
                          field.label !== "Signing Authority Name" && (
                            <span className="text-danger fs-6">*</span>
                          )}
                      </label>

                      <span className="mx-3">:</span>

                      <div className="w-100">
                        {field.key === "sports_type" ? (
                          <>
                            <CreatableSelect
                              isMulti
                              name={field.key}
                              options={sportsOptions}
                              classNamePrefix="select"
                              placeholder="Select or type sports..."
                              value={(formik.values.sports_type || []).map((sport) => {
                                const predefined = sportsOptions.find((opt) => opt.value === sport);
                                return predefined || { label: sport, value: sport };
                              })}
                              onChange={(selected) => {
                                const values = (selected || []).map((s) => s.value);
                                formik.setFieldValue(field.key, values);
                              }}
                              onBlur={() => formik.setFieldTouched(field.key, true)}
                              formatCreateLabel={(inputValue) => `Add "${inputValue}"`}
                              noOptionsMessage={({ inputValue }) =>
                                inputValue ? `Press Enter to add "${inputValue}"` : "Type to search..."
                              }
                            />

                            {/* Other sports text field - shows when "Other" is selected */}
                            {(formik.values.sports_type || []).includes("Other") && (
                              <div className="mt-2">
                                <input
                                  type="text"
                                  className="custom-input w-100"
                                  placeholder="Enter other sports (comma separated)"
                                  value={formik.values.other_sports || ""}
                                  onChange={(e) => formik.setFieldValue("other_sports", e.target.value)}
                                  onBlur={() => formik.setFieldTouched("other_sports", true)}
                                />
                                {formik.touched.other_sports && formik.errors.other_sports && (
                                  <div className="text-danger small mt-1">
                                    {formik.errors.other_sports}
                                  </div>
                                )}
                                <small className="text-muted">Enter multiple sports separated by commas</small>
                              </div>
                            )}
                          </>
                        ) : (
                          <input
                            type={field.key === "mobile_number" ? "tel" : (field.type || "text")}
                            inputMode={field.key === "mobile_number" ? "numeric" : undefined}
                            pattern={field.key === "mobile_number" ? "[0-9]*" : undefined}
                            className="custom-input w-100 mb-1"
                            name={field.key}
                            value={formik.values[field.key] || ""}
                            onChange={(e) => {
                              if (field.key === "mobile_number") {
                                const onlyNums = e.target.value.replace(/\D/g, "");
                                formik.setFieldValue(field.key, onlyNums);
                              } else {
                                formik.handleChange(e);
                              }
                            }}
                            onBlur={formik.handleBlur}
                            maxLength={field.key === "mobile_number" ? 10 : undefined}
                            max={field.key === "date" ? new Date().toISOString().split("T")[0] : undefined}
                            readOnly={field.immutable} // Make date field immutable
                            style={
                              field.immutable
                                ? {
                                  backgroundColor: '#f8f9fa',
                                  cursor: 'not-allowed',
                                  border: '1px solid #ced4da'
                                }
                                : {}
                            }
                          />
                        )}

                        {/* ✅ Error message directly below */}
                        {formik.touched[field.key] && formik.errors[field.key] && (
                          <div className="text-danger small mt-1">
                            {formik.errors[field.key]}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Address */}
                  <div className="col-7 d-flex align-items-start">
                    <label className="form-label col-4 fw-semibold small">
                      Address <span className="text-danger fs-6">*</span>
                    </label>
                    <span className="mx-3">:</span>

                    <div className="w-100">
                      <textarea
                        className="custom-input w-100 mb-1"
                        style={{ border: "1px solid black" }}
                        rows="2"
                        name="address"
                        value={formik.values.address}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      ></textarea>

                      {/* ✅ Error directly below textarea */}
                      {formik.touched.address && formik.errors.address && (
                        <div className="text-danger small mt-1">
                          {formik.errors.address}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Checkbox */}
                <div className="col-7 d-flex align-items-start" style={{ marginTop: "22px" }}>
                  <input
                    type="checkbox"
                    id="agree"
                    className="me-2 mt-1"
                    name="terms"
                    checked={formik.values.terms}
                    onChange={formik.handleChange}  // ✅ lets Formik track it
                    onBlur={formik.handleBlur}
                  />
                  <label htmlFor="agree" className="small">
                    By continuing, you accept our Terms & Conditions and Privacy Policy.
                  </label>
                </div>

                {/* Show terms validation error */}
                {formik.touched.terms && formik.errors.terms && (
                  <div className="col-7 text-danger small mt-1" style={{ marginLeft: "33%" }}>
                    {formik.errors.terms}
                  </div>
                )}

                {/* Submit Button */}
                <div
                  className="col-7 text-start"
                  style={{ marginTop: "19px", float: "right", marginRight: "-75px" }}
                >
                  <motion.button
                    type="submit"
                    disabled={!formik.values.terms || !formik.isValid}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn px-4 py-2"
                    style={{
                      padding: "10px 0",
                      width: "120px",
                      backgroundColor: "#06103B",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: formik.values.terms && formik.isValid ? "pointer" : "not-allowed"
                    }}
                  >
                    Submit
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      {showModal &&
        <MyVerticallyCenteredModal
          show={showModal}
          onSubmit={handleSubmit}
          add_form_loading={add_form_loading}
          onHide={() => {
            setShowModal(false);
          }}
          formValues={formik.values}
          isSubmitting={isModalSubmitting}
        />
      }

      {/* Internal CSS */}
      <style>
        {`
          .custom-input {
            border: 1px solid #0c0844;
            border-radius: 8px;
            padding: 8px 12px;
            outline: none;
            transition: 0.3s ease;
          }

          .custom-input:focus {
            border-color: #2206bb;
            box-shadow: 0 0 0 0.15rem rgba(30, 0, 255, 0.1);
          }

          .btn-dark {
            background-color: #0c0844;
            border: none;
            border-radius: 10px;
          }

          .btn-dark:hover {
            background-color: #1c168c;
          }

          /* Style for readonly/immutable date field */
          input[readonly] {
            background-color: #f8f9fa !important;
            cursor: not-allowed !important;
            border: 1px solid #ced4da !important;
          }
        `}
      </style>
    </div>
  );
};

export default Mou_Add_Form;