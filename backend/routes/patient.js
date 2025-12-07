// routes/patient.js
import express from "express";
import db from "../db.js";
import jwt from "jsonwebtoken";
import verifyToken from "../middleware/verifyToken.js";
import bcrypt from "bcrypt";


const router = express.Router();

// ================= Patient Registration =================
router.post("/register", async (req, res) => {
  const { fullname, email, password } = req.body;

  try {
    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = "INSERT INTO Patientdb (fullname, email, password) VALUES (?,?,?)";
    db.query(sql, [fullname, email, hashedPassword], (err) => {
      if (err) {
        console.error("DB error (patient registration):", err);
        return res.status(500).json({ message: "Error while registering" });
      }
      res.json({ message: "✅ Registered Successfully" });
    });
  } catch (err) {
    console.error("Error hashing password:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});


// ================= Patient Login (with JWT) =================
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM Patientdb WHERE email = ?";
  db.query(sql, [email], async (err, results) => {
    if (err) {
      console.error("DB error (patient login):", err);
      return res.status(500).json({ message: "Error while logging in" });
    }

    if (results.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const patient = results[0];

    // Compare password with bcrypt
    const match = await bcrypt.compare(password, patient.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: patient.id, role:"patient" }, "secret123", { expiresIn: "1h" });
    res.json({ token, patientId: patient.id, fullname: patient.fullname });
  });
});


// ================= Book Appointment =================
router.post("/book", verifyToken, (req, res) => {
  const patient_id = req.userId;
  const { doctor_id, appointment_time, symptoms } = req.body;

  if (!doctor_id || !appointment_time) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const query = `
    INSERT INTO appointments 
    (patient_id, doctor_id, appointment_time, status, patient_symptoms_notes) 
    VALUES (?, ?, ?, 'Scheduled', ?)
  `;

  db.query(
    query,
    [patient_id, doctor_id, appointment_time, JSON.stringify(symptoms || [])],
    (err, results) => {
      if (err) {
        console.error("Error booking appointment:", err);
        return res.status(500).json({ message: "Error booking appointment" });
      }
      res.status(201).json({ message: "✅ Appointment booked successfully" });
    }
  );
});

// ================= Fetch Prescriptions =================
router.get("/prescriptions", verifyToken, (req, res) => {
  const patientId = req.userId;

  const sql = `
  SELECT pr.id, pr.prescription_details, pr.file_url, pr.created_at,
         a.id AS appointmentId, a.doctor_id AS doctorId, d.fullname AS doctorName
  FROM prescriptions pr
  JOIN appointments a ON pr.appointment_id = a.id
  JOIN doctorsdb d ON a.doctor_id = d.id
  WHERE a.patient_id = ?
  ORDER BY pr.created_at DESC
`;

  db.query(sql, [patientId], (err, results) => {
    if (err) {
      console.error("DB error (fetching prescriptions):", err);
      return res.status(500).json([]);
    }
    res.json(results);
  });
});

// ================= Submit Review =================
router.post("/reviews/:appointmentId", verifyToken, (req, res) => {
  const patientId = req.userId;
  const { appointmentId } = req.params;
  const { doctorId, rating, comment } = req.body;

  // 🔹 Log incoming data for debugging
  console.log("Submitting review:", { appointmentId, doctorId, patientId, rating, comment });

  const sql = `
    INSERT INTO reviews (appointment_id, doctor_id, patient_id, rating, comment)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [appointmentId, doctorId, patientId, rating, comment], (err) => {
    if (err) {
      console.error("DB error (saving review):", err);
      return res.status(500).json({ message: "Error saving review" });
    }
    res.json({ message: "✅ Review submitted successfully" });
  });
});

// ================= Fetch Notifications =================
router.get("/notifications", verifyToken, (req, res) => {
  const patientId = req.userId;

  const sql = `SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC`;

  db.query(sql, [patientId], (err, results) => {
    if (err) {
      console.error("DB error (fetching notifications):", err);
      return res.status(500).json([]);
    }
    res.json(results);
  });
});

export default router;
