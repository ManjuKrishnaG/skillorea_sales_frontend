import React, { useState, useEffect, useRef } from 'react';
import Navbar from "../../layouts/navbar";
import Sidebar from "../../layouts/sidebar"
import "../../assets/styles/dashboard.css";
import { Link, useLocation } from "react-router-dom";
// import {vendor_mou_view_pdf} from "../../redux/super_admin/vendorSlice.js"
import { useDispatch, useSelector } from "react-redux";
import html2pdf from "html2pdf.js";
import { vendor_mou_view_pdf } from '../../redux/mou/mouSlice';

// Underline component for static placeholders
const Underline = ({ width = '200px', children }) => (
  <span
    style={{
      display: 'inline-flex',
      justifyContent: 'center',
      alignItems: 'flex-end',
      width,
      borderBottom: '1px solid black',
      padding: '2px 4px',
      fontWeight: '500',
      textAlign: 'center',
      whiteSpace: 'nowrap',
    }}
  >
    {children || <>&nbsp;</>}
  </span>
);


const Mou_Preview = () => {

  const [isToggled, setIsToggled] = useState(false);
  const [pdf, setPdf] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch();
  const pdfRef = useRef();


  const toggleSidebar = () => {
    setIsToggled(prev => !prev);
  };




  const location = useLocation()
  const pdfUrl = location.state?.pdfUrl;


  const id = location.state?.id;
  console.log(id)

  useEffect(() => {

    const getAllmoudata = async () => {
      if (!id) {
        return
      }
      try {
        const response = await dispatch(vendor_mou_view_pdf({ "id": id }));
        console.log("API Response:", response);
        setPdf(response.payload.data.data);
      } catch (error) {
        console.error("Error fetching slots:", error);
      } finally {
        setIsLoading(false); // 🔥 This line is very important!
      }
    };
    getAllmoudata();
  }, [id]);

  const handleDownloadPDF = () => {
    const pdfUrl = location.state?.pdfUrl;

    if (!pdfUrl) {
      console.error("No PDF URL found!");
      return;
    }

    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "MoU.pdf"; // name of downloaded file
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  const handleShare = async () => {
    const shareUrl = pdfUrl || "";

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Vendor MoU",
          text: "Here is the MoU preview.",
          url: shareUrl,
        });
        console.log("Shared successfully");
      } catch (error) {
        console.error("Sharing failed", error);
      }
    } else {
      // fallback
      navigator.clipboard.writeText(shareUrl);
      toastSuccess("Link copied to clipboard!");
    }
  };




  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div ref={pdfRef} className="container-fluid mt-5">

            <div className="d-flex align-items-center justify-content-between">
              <div>
                <h5 className="fw-bold">MOU Preview</h5>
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
              <div>
                <div className="d-flex justify-content-center align-items-center gap-3">
                  <button
                    onClick={handleDownloadPDF}
                    className="text-white rounded-2 px-3 py-2 w-100"
                    style={{
                      backgroundColor: '#06103B',
                      height: '50px',
                      border: 'none',
                      width: '120px',
                      fontSize: '14px',
                      fontWeight: 600,
                    }}
                  >
                    Download
                  </button>

                  <button
                    onClick={handleShare}
                    className="text-white rounded-2 px-3 py-2 w-100"
                    style={{
                      backgroundColor: '#06103B',
                      height: '50px',
                      border: 'none',
                      width: '120px',
                      fontSize: '14px',
                      fontWeight: 600,
                    }}
                  >
                    Share
                  </button>
                </div>

              </div>
            </div>

            {pdfUrl ? (
              <div className="mt-4" style={{ height: "80vh" }}>
                <iframe
                  src={pdfUrl}
                  title="MoU PDF Preview"
                  style={{
                    width: "100%",
                    height: "100%",
                    border: "1px solid #ccc",
                    borderRadius: "8px",
                  }}
                />
              </div>
            ) : (
              <p className="mt-4 text-muted">No PDF available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mou_Preview;
