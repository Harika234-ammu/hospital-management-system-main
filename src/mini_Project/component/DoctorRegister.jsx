import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonFields from "./CommonFields";
// Adjust this path if your image is elsewhere
import leftDoctorImage from "../../assets/register.jpg"; // Use your chosen doctor image
import "../styles/DoctorRegister.css";

const DoctorRegister = () => {
  const navigate = useNavigate();
  const [formDetails, setFormDetails] = useState({
    fullname: "",
    email: "",
    password: "",
    qualification: "",
    specialization: "",
    licenseNumber: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormDetails({ ...formDetails, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/doctor/register", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...formDetails, role: "doctor" })
      });
      const result = await response.json();
      if (response.ok) {
        alert(result.message);
        navigate("/Login");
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
        <img src={leftDoctorImage} alt="Doctor illustration" className="large-bg-img"/>
      </div>
      <div className="right-bg">
        <div className="plain-center">
          <h1 className="register-heading">Doctor Registration</h1>
          <form onSubmit={handleSubmit} className="register-form">
            <CommonFields formDetails={formDetails} handleChange={handleChange} />
            <select className="bars" name="qualification" value={formDetails.qualification} onChange={handleChange}>
              <option value="">Select Qualification</option>
              <option value="btech">B.Tech</option>
              <option value="mtech">M.Tech</option>
              <option value="phd">PhD</option>
            </select>
            <br />
            <input className="bars" type="text" placeholder="Specialization" name="specialization" value={formDetails.specialization} onChange={handleChange}/>
            <br />
            <input className="bars" type="text" placeholder="Medical License Number" name="licenseNumber" value={formDetails.licenseNumber} onChange={handleChange}/>
            <br />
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

export default DoctorRegister;
