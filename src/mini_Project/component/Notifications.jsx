import React, { useEffect, useState } from "react";
import axios from "axios";

const Notifications = ({ doctorId, token }) => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (!doctorId) return;
    fetchNotifications();
  }, [doctorId, token]);

  const fetchNotifications = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/doctor/notifications/${doctorId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNotifications(res.data);
    } catch (err) {
      console.error("Error fetching notifications:", err);
    }
  };

  return (
    <div>
      <h3>🔔 Notifications</h3>
      {notifications.length === 0 ? (
        <p>No notifications</p>
      ) : (
        <ul>
          {notifications.map((n) => (
            <li key={n.id}>
              {n.message} — <em>{new Date(n.created_at).toLocaleString()}</em>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Notifications;
