import axios from "axios";

const API_URL = "http://localhost:5000/api/plans";

export const getPlans = async (token) => {
    const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
};
