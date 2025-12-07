import React, { useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { getDoctorById } from "../ruleEngine/doctors";
import "./DoctorDetailPage.css";

export default function DoctorDetailPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const doctor = location.state?.doctor || getDoctorById(Number(id));

  const [reviews, setReviews] = useState(doctor?.reviews || []);
  const [newReview, setNewReview] = useState({ user: "", comment: "" });
  const [showReviews, setShowReviews] = useState(false);

  if (!doctor) return <h2 style={{ textAlign: "center" }}>Doctor not found</h2>;

  const handleAddReview = () => {
    if (!newReview.user || !newReview.comment) {
      alert("Please enter your name and review.");
      return;
    }
    setReviews([{ ...newReview }, ...reviews]);
    setNewReview({ user: "", comment: "" });
  };

  return (
    <div className="doctor-detail-page">
      {!showReviews ? (
        <>
          {/* Doctor Info Section */}
          <div className="doctor-info-box">
            <h1 className="doctor-name">{doctor.fullname}</h1>
            <p><strong>Specialty:</strong> {doctor.specialization}</p>
            <p><strong>Qualifications:</strong> {doctor.qualifications}</p>
            <p><strong>Experience:</strong> {doctor.experience_years} years</p>
            <p><strong>Clinic:</strong> {doctor.clinic}, {doctor.location}</p>
            <p><strong>Timings:</strong> {doctor.timings}</p>
            <p><strong>Contact:</strong> {doctor.contact}</p>
            <p><strong>Bio:</strong> {doctor.bio}</p>

            <div className="button-group">
              <button
                className="book-btn"
                onClick={() => navigate("/book", { state: { doctor } })}
              >
                Book Appointment
              </button>
              <button
                className="review-btn"
                onClick={() => setShowReviews(true)}
              >
                Reviews
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Reviews Section */}
          <div className="review-box">
            <h2>Patient Reviews</h2>
            {reviews.length === 0 && <p>No reviews yet.</p>}
            {reviews.map((r, i) => (
              <div key={i} className="patient-review">
                <p><strong>{r.user}</strong></p>
                <p>{r.comment}</p>
              </div>
            ))}
          </div>

          {/* Add Review Section */}
          <div className="add-review-box">
            <h2>Add Your Review</h2>
            <input
              type="text"
              placeholder="Your Name"
              value={newReview.user}
              onChange={(e) => setNewReview({ ...newReview, user: e.target.value })}
            />
            <textarea
              placeholder="Your Review"
              value={newReview.comment}
              onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
            />
            <button onClick={handleAddReview}>Submit Review</button>
            <button className="back-btn" onClick={() => setShowReviews(false)}>
              Back
            </button>
          </div>
        </>
      )}
    </div>
  );
}
