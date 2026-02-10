import axios from "axios";

const BASE_URL = "http://localhost:5000/api/subscriptions";
/* const token = localStorage.getItem("token");
console.log("Token sent to API:", token); */

// Subscribe to a plan
export const subscribePlan = async (planId, token) => {
    const res = await axios.post(`${BASE_URL}/subscribe/${planId}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
};

// Get current user's subscription
export const getMySubscription = async (token) => {
    const res = await axios.get(`${BASE_URL}/my-subscription`, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
};

// Admin: get all subscriptions
export const getAllSubscriptions = async (token) => {
    const res = await axios.get(`${BASE_URL}/admin/subscriptions`, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
};
