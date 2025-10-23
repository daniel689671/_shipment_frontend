import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [disabled, setDisabled] = useState(false);
  const [message, setMessage] = useState("");

  // Check if super admin already exists
  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const res = await fetch(
          "http://localhost:4000/api/auth/check-superadmin"
        );
        const data = await res.json();
        if (data.exists) {
          setDisabled(true);
          setMessage("Super Admin already registered. Access denied.");
        }
      } catch (err) {
        console.error(err);
      }
    };
    checkAdmin();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:4000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (data.success) {
        alert("Super Admin registered successfully");
        navigate("/login");
      } else {
        setMessage(data.message || "Registration failed");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Super Admin Register
        </h2>
        {message && <p className="text-red-500 text-center mb-3">{message}</p>}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
            disabled={disabled}
            className="w-full mb-3 p-2 border rounded-md"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            disabled={disabled}
            className="w-full mb-3 p-2 border rounded-md"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            disabled={disabled}
            className="w-full mb-3 p-2 border rounded-md"
          />
          <button
            type="submit"
            disabled={disabled}
            className={`w-full py-2 rounded-md text-white font-semibold ${
              disabled ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
