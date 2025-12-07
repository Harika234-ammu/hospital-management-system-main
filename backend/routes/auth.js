import express from "express";
import db from "../db.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Check patient
const patientQuery = "SELECT * FROM Patientdb WHERE email = ?";
db.query(patientQuery, [email], async (err, result) => {
  if (err) return res.status(500).json({ message: "DB error" });
  if (result.length > 0) {
    const patient = result[0];
    const match = await bcrypt.compare(password, patient.password);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: patient.id, role: "patient" }, process.env.JWT_SECRET);
    return res.json({ token, role: "patient" });
  }

    // Check doctor
const doctorQuery = "SELECT * FROM doctorsdb WHERE email = ?";
db.query(doctorQuery, [email], async (err2, result2) => {
  if (err2) return res.status(500).json({ message: "DB error" });
  if (result2.length > 0) {
    const doctor = result2[0];

    if (doctor.status === "Pending") return res.status(403).json({ message: "Pending admin approval" });
    if (doctor.status === "Rejected") return res.status(403).json({ message: "Application rejected" });

    const match = await bcrypt.compare(password, doctor.password);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: doctor.id, role: "doctor" }, process.env.JWT_SECRET);
    return res.json({ token, role: "doctor" });
  }

      // Admin (hardcoded)
      if (email === "admin@system.com" && password === "admin123") {
        const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET);
        return res.json({ token, role: "admin" });
      }

      return res.status(401).json({ message: "Invalid credentials" });
    });
  });
});

export default router;
