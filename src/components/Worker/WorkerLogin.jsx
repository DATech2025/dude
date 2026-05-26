import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function WorkerLogin() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // TEMP LOGIN
    if (phone === "9999999999" && password === "1234") {
      localStorage.setItem("workerToken", "true");
      navigate("/worker");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <form className="bg-white p-6 rounded-2xl shadow w-80" onSubmit={handleLogin}>
        <h2 className="text-xl font-semibold mb-4 text-center">Worker Login</h2>

        <input
          type="text"
          placeholder="Phone Number"
          className="w-full mb-3 p-2 border rounded"
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-2 border rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-green-500 text-white py-2 rounded">
          Login
        </button>
      </form>
    </div>
  );
}