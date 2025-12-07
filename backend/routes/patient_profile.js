// routes/patient_profile.js
import express from "express";
import db from "../db.js";
import verifyToken from "../middleware/verifyToken.js";

const router = express.Router();

// Save or update patient profile
router.post("/profile", verifyToken, (req, res) => {
  const patientId = req.userId; // from JWT
  const { age, gender, medical_history, allergies, ongoing_medications } = req.body;

  const sql = `
    INSERT INTO patient_profile 
      (patient_id, age, gender, medical_history, allergies, ongoing_medications)
    VALUES (?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE 
      age = VALUES(age),
      gender = VALUES(gender),
      medical_history = VALUES(medical_history),
      allergies = VALUES(allergies),
      ongoing_medications = VALUES(ongoing_medications)
  `;

  db.query(
    sql,
    [patientId, age, gender, medical_history, allergies, ongoing_medications],
    (err, result) => {
      if (err) {
        console.error("DB error (saving profile):", err);
        return res.status(500).json({ message: "Error saving profile" });
      }
      res.json({ message: "Profile saved successfully" });
    }
  );
});

export default router;
