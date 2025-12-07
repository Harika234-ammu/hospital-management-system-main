// components/Appointments.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const Appointments = ({ doctorId, token }) => {
  const [appointments, setAppointments] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [doctorNotes, setDoctorNotes] = useState("");
  const [prescriptionDetails, setPrescriptionDetails] = useState("");
  const [file, setFile] = useState(null);

  // Fetch appointments
  useEffect(() => {
    if (!doctorId) return;

    const fetchAppointments = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/doctor/appointments/${doctorId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setAppointments(res.data);
      } catch (err) {
        console.error("Error fetching appointments:", err);
      }
    };

    fetchAppointments();
  }, [doctorId, token]);

  // Complete appointment with notes, prescription, and file
  const completeAppointment = async (id) => {
    const formData = new FormData();
    formData.append("doctorNotes", doctorNotes);
    formData.append("prescriptionDetails", prescriptionDetails);
    if (file) formData.append("file", file);

    try {
      await axios.post(
        `http://localhost:5000/doctor/appointments/${id}/complete`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("✅ Appointment completed! Patient notified with prescription & review request.");
      setSelectedAppointment(null);
      setDoctorNotes("");
      setPrescriptionDetails("");
      setFile(null);

      // Refresh appointments
      const res = await axios.get(
        `http://localhost:5000/doctor/appointments/${doctorId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAppointments(res.data);
    } catch (err) {
      console.error("Error completing appointment:", err);
      alert("❌ Could not complete appointment");
    }
  };

  return (
    <div>
      <h3>Appointments</h3>
      {appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        <ul>
          {appointments.map((appt) => (
            <li key={appt.id} style={{ marginBottom: "20px", padding: "10px", border: "1px solid #ccc" }}>
              <strong>{appt.patientName}</strong> — {new Date(appt.date).toLocaleString()}
              <br />
              Age: {appt.age || "-"}, Gender: {appt.gender || "-"}, Allergies: {appt.allergies || "-"}
              <br />
              Symptoms: {appt.symptoms.join(", ")}
              <br />
              Status: {appt.status}

              {/* Display doctor notes and prescription if appointment is completed */}
              {appt.status === "Completed" && (
                <div style={{ marginTop: "10px", padding: "10px", border: "1px dashed gray" }}>
                  <strong>Doctor Notes:</strong> {appt.doctorNotes || "-"} <br />
                  <strong>Prescription:</strong> {appt.prescriptionDetails || "-"} <br />
                  {appt.prescriptionFile && (
                    <a href={appt.prescriptionFile} target="_blank" rel="noopener noreferrer">
                      Download Prescription
                    </a>
                  )}
                </div>
              )}

              {/* Show form to complete scheduled appointment */}
              {appt.status === "Scheduled" && (
                <button onClick={() => setSelectedAppointment(appt)} style={{ marginTop: "10px" }}>
                  Mark as Completed
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      {/* Complete Appointment Form */}
      {selectedAppointment && (
        <div style={{ marginTop: "20px", padding: "10px", border: "2px solid gray" }}>
          <h4>Complete Appointment for {selectedAppointment.patientName}</h4>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              completeAppointment(selectedAppointment.id);
            }}
          >
            <textarea
              placeholder="Doctor notes"
              value={doctorNotes}
              onChange={(e) => setDoctorNotes(e.target.value)}
              required
              style={{ width: "100%", minHeight: "80px", marginBottom: "10px" }}
            />
            <textarea
              placeholder="Prescription details"
              value={prescriptionDetails}
              onChange={(e) => setPrescriptionDetails(e.target.value)}
              required
              style={{ width: "100%", minHeight: "80px", marginBottom: "10px" }}
            />
            <input type="file" onChange={(e) => setFile(e.target.files[0])} style={{ marginBottom: "10px" }} />
            <br />
            <button type="submit">✅ Save & Complete</button>
            <button type="button" onClick={() => setSelectedAppointment(null)} style={{ marginLeft: "10px" }}>
              ❌ Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Appointments;
