import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/First.css';
import doctorImg from '../../assets/doctors.png'; // or wherever your doctor image is

const First = () => {
  const navigate = useNavigate();

  return (
    <div className="hero-container">
      <div className="hero-left">
        <h1>
          Consult with <span className="blue">Doctors Online</span> <br />
          about your health — <span className="bold">24×7</span> <br />
          Free Live Chat
        </h1>
        <p className="subtitle">
          At AI HealthCare, we help you get instant medical guidance powered by AI and connect you with expert doctors to ensure a healthier life.
        </p>
        <div className="hero-buttons">
          <button className="patient-btn" onClick={() => navigate('/patientReg')}>
            I'm a Patient
          </button>
          <button className="doctor-btn" onClick={() => navigate('/DocRegister')}>
            I'm a Doctor
          </button>
        </div>
      </div>
      <div className="hero-right">
        <img src={doctorImg} alt="Doctor" className="doctor-img" />
      </div>
    </div>
  );
};

export default First;
