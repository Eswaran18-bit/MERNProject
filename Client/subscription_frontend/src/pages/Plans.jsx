import { useEffect, useState } from "react";
import { getPlans } from "../api/plans";
import { subscribePlan } from "../api/subscriptions";
import "../css/Plans.css";

export default function Plans({ token }) {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    getPlans(token).then(setPlans).catch(console.error);
  }, [token]);

  const handleSubscribe = async (id) => {
    try {
      const data = await subscribePlan(id, token);
      alert(`Subscribed to ${data.plan.name}`);
    } catch (err) {
      alert("Subscription failed");
    }
  };

  return (
    <div className="plans-container">
      <h2>Plans</h2>
      <ul className="plans-list">
        {plans.map((plan) => (
          <li key={plan._id}>
            <strong>{plan.name}</strong>
            <p>
              ${plan.price} - {plan.duration} month(s)
            </p>
            <button onClick={() => handleSubscribe(plan._id)}>Subscribe</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
