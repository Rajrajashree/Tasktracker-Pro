import { useState } from "react";
import { login } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login({ onClose }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(form);
      if (res.data && typeof res.data === "string") {
        localStorage.setItem("token", res.data);
        onClose(); // Close popup
        navigate("/taskpage"); // Redirect
      } else {
        alert("Login failed. No token received.");
      }
    } catch (err) {
      alert("Login failed. Please try again.");
      console.error("Login error:", err);
    }
  };

  return (
    <form className="form-container" onSubmit={handleSubmit} autoComplete="off">
      <h2>Login</h2>
      <input
        type="text"
        placeholder="Username"
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
        required
        style={{ color: "black" }}
      />
      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
        style={{ color: "black" }}
      />
      <button type="submit">Login</button>
    </form>
  );
}
