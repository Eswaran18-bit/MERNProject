import { useEffect, useState } from "react";
import { getAllSubscriptions } from "../api/subscriptions";
import "../css/AdminSubscriptions.css"; // make sure this path is correct

export default function AdminSubscriptions({ token }) {
  const [subscriptions, setSubscriptions] = useState([]);

  useEffect(() => {
    if (!token) return;
    getAllSubscriptions(token).then(setSubscriptions).catch(console.error);
  }, [token]);

  return (
    <div className="admin-container">
      <h2>All Subscriptions</h2>
      {subscriptions.length === 0 ? (
        <p>No subscriptions found.</p>
      ) : (
        <ul className="subscription-list">
          {subscriptions.map((sub) => (
            <li key={sub._id}>
              User: {sub.user?.name || "N/A"} - Plan: {sub.plan?.name || "N/A"}{" "}
              - Status: {sub.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
