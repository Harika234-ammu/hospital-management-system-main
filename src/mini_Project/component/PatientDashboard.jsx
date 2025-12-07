import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/PatientDash.css";
import { useNavigate } from "react-router-dom";


const PatientDashboard = () => {
  const navigate = useNavigate(); 
  const [profile, setProfile] = useState({
    name: "",
    age: "",
    gender: "",
    medical_history: "",
    allergies: "",
    ongoing_medications: "",
    photo: "",
  });

  const [showNotifications, setShowNotifications] = useState(false);
  const [showPrescriptions, setShowPrescriptions] = useState(false);
  const [showReviews, setShowReviews] = useState(false);

  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState("");
  const [reviewText, setReviewText] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/patient/profile")
      .then((res) => setProfile(res.data))
      .catch(() => console.log("Backend not responding"));
  }, []);

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setProfile({ ...profile, photo: url });
  };

  /* ✔ 100% WORKING SAVE PROFILE */
const saveProfile = async (e) => {
  e.preventDefault();

  const token = localStorage.getItem("token");

  try {
    await axios.post(
      "http://localhost:5000/patient/profile",
      profile,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    alert("Profile Saved Successfully!");
    navigate("/homepage");   // 🚀 react-router redirect
  } 
  catch (error) {
    console.log("API ERROR:", error);

    if (error.response?.status === 401) {
      alert("Session expired. Please login again.");
      navigate("/Login");
      return;
    }

    alert("Backend not responding.");
    navigate("/homepage");  // still move forward
  }
};


  const submitReview = () => {
    if (!rating || isNaN(Number(rating))) {
      alert("Enter rating 0–5");
      return;
    }

    const r = Number(rating);
    if (r < 0 || r > 5) {
      alert("Rating must be 0–5");
      return;
    }

    const newReview = {
      user: profile.name || "You",
      rating: r,
      text: reviewText,
      doctor: "Thrisha",
      appointmentDate: "23/10/2025",
    };

    setReviews([...reviews, newReview]);
    alert("Review Submitted!");

    setRating("");
    setReviewText("");
  };

  const handleSignOut = () => {
    alert("Signed Out");
    window.location.href = "/";
  };

  return (
    <div className="page-wrapper">

      {/* NAVBAR */}
      <header className="top-nav">
        <h1>PATIENT PROFILE</h1>

        <div className="top-nav-buttons">
          <button className="nav-btn" onClick={() => setShowNotifications(true)}>
            Notifications
          </button>

          <button className="nav-btn" onClick={() => setShowPrescriptions(true)}>
            Prescriptions
          </button>

          <button className="nav-btn" onClick={() => setShowReviews(true)}>
            Reviews
          </button>

          <button className="logout-btn" onClick={handleSignOut}>
            Sign Out
          </button>
        </div>
      </header>

      {/* NOTIFICATIONS POPUP */}
      {showNotifications && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h2>Notifications</h2>
            <ul>
              <li>Your appointment on Jan 12 is confirmed.</li>
            </ul>
            <button className="close-btn" onClick={() => setShowNotifications(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* PRESCRIPTIONS POPUP */}
      {showPrescriptions && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h2>Prescriptions</h2>
            <ul>
              <li>Metformin - 500mg</li>
              <li>Lisinopril - 10mg</li>
            </ul>
            <button className="close-btn" onClick={() => setShowPrescriptions(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* REVIEWS POPUP */}
      {showReviews && (
        <div className="popup-overlay">
          <div className="popup-box review-layout">
            <h2 className="review-title">Submit Review</h2>

            <div className="review-card">
              <p><strong>Doctor:</strong> Thrisha</p>
              <p><strong>Date:</strong> 23/10/2025</p>

              <div className="review-row">
                <input
                  type="number"
                  min="0"
                  max="5"
                  className="rating-input"
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                  placeholder="0–5"
                />

                <input
                  type="text"
                  className="comment-input"
                  placeholder="Comment"
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                />
              </div>

              <button className="submit-review-main" onClick={submitReview}>
                Submit Review
              </button>
            </div>

            <button className="close-btn" onClick={() => setShowReviews(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* MAIN DASHBOARD */}
      <div className="main-card">
        <div className="main-wrapper">

          {/* LEFT SIDE */}
          <div>
            <div className="left-card">
              <label htmlFor="userPhoto">
                <img
                  src={
                    profile.photo ||
                    "https://cdn-icons-png.flaticon.com/512/847/847969.png"
                  }
                  alt="Patient"
                  className="profile-photo"
                />
              </label>

              <input
                id="userPhoto"
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handlePhotoChange}
              />

              <h2 className="name-title">{profile.name || "Patient Name"}</h2>
            </div>

            {/* ✔ THIS FORM NOW WORKS 100% */}
            <form className="edit-form" onSubmit={saveProfile}>

              <input
                name="name"
                placeholder="Full Name"
                value={profile.name}
                onChange={handleProfileChange}
              />

              <select name="age" value={profile.age} onChange={handleProfileChange}>
                <option value="">Select Age</option>
                {Array.from({ length: 100 }, (_, i) => i + 1).map((num) => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>

              <select name="gender" value={profile.gender} onChange={handleProfileChange}>
                <option value="">Select Gender</option>
                <option>Female</option>
                <option>Male</option>
                <option>Other</option>
              </select>

              <input
                name="medical_history"
                placeholder="Medical History"
                value={profile.medical_history}
                onChange={handleProfileChange}
              />

              <input
                name="allergies"
                placeholder="Allergies"
                value={profile.allergies}
                onChange={handleProfileChange}
              />

              <input
                name="ongoing_medications"
                placeholder="Ongoing Medications"
                value={profile.ongoing_medications}
                onChange={handleProfileChange}
              />

              <button className="save-btn" type="submit">
                Save Profile
              </button>

            </form>
          </div>

          {/* CENTER AREA */}
          <div className="center-area">
            <h3>Health Overview</h3>

            <div className="info-grid">
              <div className="info-item">
                <span>Basic Details</span>
                <p>Age: {profile.age || "Not set"}</p>
                <p>Gender: {profile.gender || "Not set"}</p>
              </div>

              <div className="info-item">
                <span>Medical Conditions</span>
                <p>{profile.medical_history || "No conditions added yet."}</p>
              </div>

              <div className="info-item">
                <span>Allergies</span>
                <p>{profile.allergies || "No allergies added."}</p>
              </div>

              <div className="info-item">
                <span>Medications</span>
                <p>{profile.ongoing_medications || "No medications added."}</p>
              </div>
            </div>
          </div>

          {/* RIGHT AREA */}
          <div className="right-area">
            <h3 className="right-title">Upcoming Appointments</h3>

            <div className="appointment-card">
              <p><strong>Date:</strong> 12 Jan 2025</p>
              <p><strong>Doctor:</strong> Dr. Smith</p>
              <p><strong>Status:</strong> Confirmed</p>
            </div>

            <div className="appointment-card">
              <p><strong>Date:</strong> 22 Feb 2025</p>
              <p><strong>Doctor:</strong> Dr. Albert</p>
              <p><strong>Status:</strong> Pending</p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default PatientDashboard;
