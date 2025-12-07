import React from "react";
import { jwtDecode } from "jwt-decode";
import DoctorProfile from "./DoctorProfile";
import Appointments from "./Appointments";
import Notifications from "./Notifications";
import Reviews from "./Reviews";
import "../styles/DocDashboard.css";

const DoctorDashboard = () => {
  const token = localStorage.getItem("token");
  const doctorId = token ? jwtDecode(token)?.id : null;
  console.log("Token:", localStorage.getItem("token"));
  console.log("Decoded:", jwtDecode(localStorage.getItem("token")));


  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>👨‍⚕️ Doctor Dashboard</h2>
      </div>
      <div className="dashboard-grid">
        <div className="dashboard-widget">
           <DoctorProfile doctorId={doctorId} token={token} />
        </div>
        <div className="dashboard-widget">
          <Appointments doctorId={doctorId} token={token} />
        </div>
        <div className="dashboard-widget">
          <Notifications doctorId={doctorId} token={token} />
        </div>
        <div className="dashboard-widget">
          <Reviews doctorId={doctorId} token={token} />
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
