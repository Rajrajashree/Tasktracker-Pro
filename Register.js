import { useState } from "react";
import { register, login } from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Register.css";

export default function Register({ onClose }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      const res = await login(form);
      localStorage.setItem("token", res.data);
      setMessage("✅ Registered! Redirecting...");
      onClose();
      setTimeout(() => navigate("/taskpage"), 100);
    } catch (err) {
      setMessage("❌ Account already exist please Login in.");
    }
  };

  return (
    <form className="form-container" onSubmit={handleRegister}>
      <h2>Register</h2>

      <div className="input-wrapper">
        <i className="fas fa-user"></i>
        <input
          type="text"
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          required
        />
      </div>

      <div className="input-wrapper">
        <i className="fas fa-lock"></i>
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
      </div>

      <button type="submit">
        <i className="fas fa-user-plus" style={{ marginRight: "8px" }}></i>
        Register
      </button>

      {message && <p>{message}</p>}
    </form>
  );
}
