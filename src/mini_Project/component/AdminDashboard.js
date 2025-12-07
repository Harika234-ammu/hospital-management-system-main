
import React, { useEffect, useState } from "react";

const AdminDashboard = () => {
  const [pendingDoctors, setPendingDoctors] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/admin/pending-doctors")
      .then((res) => res.json())
      .then((data) => setPendingDoctors(data))
      .catch((err) => console.error(err));
  }, []);

  const handleVerify = async (doctorId, status) => {
    try {
      const response = await fetch("http://localhost:5000/admin/verify-doctor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ doctorId, status }),
      });

      const result = await response.json();
      alert(result.message);

      setPendingDoctors(pendingDoctors.filter((doc) => doc.id !== doctorId));
    } catch (error) {
      console.error("Verification error:", error);
    }
  };

  return (
    <div>
      <h1>Admin Dashboard - Pending Doctors</h1>
      {pendingDoctors.length === 0 ? (
        <p>No pending doctors</p>
      ) : (
        <ul>
          {pendingDoctors.map((doc) => (
            <li key={doc.id}>
              {doc.fullname} - {doc.specialization} ({doc.licenseNumber})
              <button onClick={() => handleVerify(doc.id, "Approved")}>Approve ✅</button>
              <button onClick={() => handleVerify(doc.id, "Rejected")}>Reject ❌</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AdminDashboard;
