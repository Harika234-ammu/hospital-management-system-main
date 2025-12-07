import React, { useEffect, useState } from "react";
import axios from "axios";

const Reviews = ({ doctorId, token }) => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if (!doctorId) return;
    fetchReviews();
  }, [doctorId, token]);

  const fetchReviews = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/doctor/reviews/${doctorId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setReviews(res.data);
    } catch (err) {
      console.error("Error fetching reviews:", err);
    }
  };

  return (
    <div>
      <h3>⭐ Patient Reviews</h3>
      {reviews.length === 0 ? (
        <p>No reviews yet</p>
      ) : (
        <ul>
          {reviews.map((r) => (
            <li key={r.id}>
              <strong>Rating:</strong> {r.rating}/5 <br />
              <strong>Comment:</strong> {r.comment || "No comment"} <br />
              <em>{new Date(r.created_at).toLocaleString()}</em>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Reviews;
