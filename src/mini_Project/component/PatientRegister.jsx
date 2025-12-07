import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonFields from "./CommonFields";

// The left photo (large, not boxed), adjust the path if needed
import leftImage from '../../assets/registerlogin.jpg';  // or your chosen image, e.g. login-page.jpg
import "../styles/PatientRegister.css";

const PatientRegister = () => {
  const navigate = useNavigate();
  const [formDetails, setFormDetails] = useState({
    fullname: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormDetails({ ...formDetails, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/patient/register", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ ...formDetails, role: "patient" })
      });

      const result = await response.json();
      if (response.ok) {
        alert("Patient Registered Successfully");
        navigate("/PatientDash");
      } else {
        alert("Registration failed: " + result.message);
      }
    } catch (error) {
      console.error("Registration error:", error);
    }
  };

  return (
    <div className="split-container">
      <div className="left-bg">
        {/* Large decorative image, fills the pane (not in card/box) */}
        <img src={leftImage} alt="Decoration" className="large-bg-img"/>
        {/* Optionally add position: absolute floating avatars here if you need more elements */}
      </div>
      <div className="right-bg">
        <div className="plain-center">
          <h1 className="register-heading">Patient Registration</h1>
          <form onSubmit={handleSubmit} className="register-form">
            <CommonFields formDetails={formDetails} handleChange={handleChange} />
            <p>
              Already have an account?
              <span className="blue-link" onClick={() => navigate("/Login")}> Login</span>
            </p>
            <button type="submit" className="register-btn">Register</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PatientRegister;
