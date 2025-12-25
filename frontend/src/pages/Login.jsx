import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Login failed: " + (error.response?.data?.message || "Unknown error"));
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={submit} className="auth-form">
        <h2 className="auth-title">Welcome Back</h2>
        <input 
          className="form-input" 
          placeholder="Email" 
          value={form.email} 
          onChange={e => setForm({...form, email: e.target.value})}
        />
        <input 
          className="form-input" 
          type="password" 
          placeholder="Password" 
          value={form.password} 
          onChange={e => setForm({...form, password: e.target.value})}
        />
        <button className="btn">Login</button>
        <p className="auth-footer">
            Don't have an account? <Link to="/register" className="auth-link">Register</Link>
        </p>
      </form>
    </div>
  );
}
