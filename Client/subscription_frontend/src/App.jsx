import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Plans from "./pages/Plans";
import MySubscription from "./pages/MySubscription";
import AdminSubscriptions from "./pages/AdminSubscriptions";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login setToken={setToken} />} />
        <Route path="/plans" element={<Plans token={token} />} />
        <Route
          path="/my-subscription"
          element={<MySubscription token={token} />}
        />
        <Route
          path="/admin-subscriptions"
          element={<AdminSubscriptions token={token} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
