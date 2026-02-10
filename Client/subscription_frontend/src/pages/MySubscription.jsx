import { useEffect, useState } from "react";

import { getMySubscription, subscribePlan } from "../api/subscriptions";
import "../css/MySubscription.css";

export default function MySubscription({ token }) {
  const [subscription, setSubscription] = useState(null);

  useEffect(() => {
    getMySubscription(token).then(setSubscription).catch(console.error);
  }, [token]);

  if (!subscription) return <p>No subscription found</p>;

  return (
    <div className="subscription-container">
      <h2>My Subscription</h2>
      <p>Plan: {subscription.plan.name}</p>
      <p>Status: {subscription.status}</p>
      <p>Start: {new Date(subscription.start_date).toLocaleDateString()}</p>
      <p>End: {new Date(subscription.end_date).toLocaleDateString()}</p>
    </div>
  );
}
