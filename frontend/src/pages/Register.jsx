import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", form);
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Registration failed: " + (error.response?.data?.message || "Unknown error"));
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={submit} className="auth-form">
        <h2 className="auth-title">Create Account</h2>
        <input 
          className="form-input" 
          placeholder="Name" 
          value={form.name} 
          onChange={e => setForm({...form, name: e.target.value})}
        />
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
        <button className="btn">Register</button>
        <p className="auth-footer">
            Already have an account? <Link to="/" className="auth-link">Login</Link>
        </p>
      </form>
    </div>
  );
}
