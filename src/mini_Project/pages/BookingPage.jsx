import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import {jwtDecode} from "jwt-decode";
import "./BookingPage.css";

export default function BookingPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const doctor = location.state?.doctor;

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  if (!doctor) return <p style={{ textAlign: "center" }}>No doctor selected.</p>;

  // Generate next 30 days
  const today = new Date();
  const availableDates = [];
  for (let i = 0; i < 30; i++) {
    const date = new Date();
    date.setDate(today.getDate() + i);
    availableDates.push(date.toLocaleDateString("en-CA"));
  }

  // Generate 30-min interval time slots from doctor timings
  const hoursOptions = [];
  const hoursMatch = doctor.timings?.match(/(\d+)(am|pm)-(\d+)(am|pm)/i);
  if (hoursMatch) {
    let start = parseInt(hoursMatch[1]);
    let end = parseInt(hoursMatch[3]);

    start = hoursMatch[2].toLowerCase() === "pm" && start !== 12 ? start + 12 : start;
    end = hoursMatch[4].toLowerCase() === "pm" && end !== 12 ? end + 12 : end;

    for (let h = start; h < end; h++) {
      hoursOptions.push(`${h}:00`);
      hoursOptions.push(`${h}:30`);
    }
  }

  const handleBooking = async () => {
    if (!selectedDate || !selectedTime) {
      alert("Please select date and time.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const decoded = jwtDecode(token);
      const patientId = decoded.id;

      // Combine date and time into MySQL DATETIME format
      const appointmentDateTime = new Date(`${selectedDate}T${selectedTime}:00`);
      const formattedDateTime = appointmentDateTime
        .toISOString()
        .slice(0, 19)
        .replace("T", " ");

      const appointmentData = {
        patient_id: patientId,
        doctor_id: doctor.id,
        appointment_time: formattedDateTime,
        symptoms: ["General Checkup"], // replace with real symptoms if needed
      };

      await axios.post("http://localhost:5000/patient/book", appointmentData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("✅ Appointment booked successfully!");
      navigate("/confirmation", {
        state: { doctor, date: selectedDate, time: selectedTime },
      });
    } catch (err) {
      console.error("Error booking appointment:", err);
      alert("❌ Failed to book appointment. Please try again.");
    }
  };

  return (
    <div className="booking-page">
      <h2>Book Appointment for {doctor.fullname}</h2>
      <p><strong>Specialty:</strong> {doctor.specialization}</p>
      <p><strong>Clinic:</strong> {doctor.clinic}, {doctor.location}</p>

      <label>Select Date:</label>
      <select value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}>
        <option value="">--Select Date--</option>
        {availableDates.map((d) => (
          <option key={d} value={d}>{d}</option>
        ))}
      </select>

      <label>Select Time:</label>
      <select value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)}>
        <option value="">--Select Time--</option>
        {hoursOptions.map((h) => (
          <option key={h} value={h}>{h}</option>
        ))}
      </select>

      <button className="proceed-btn" onClick={handleBooking}>
        Proceed to Confirmation
      </button>
    </div>
  );
}
