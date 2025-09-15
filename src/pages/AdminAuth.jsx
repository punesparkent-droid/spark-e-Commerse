// src/pages/AdminAuth.jsx
import React, { useState } from "react";
import { signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function AdminAuth() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, form.email, form.password);
      nav("/admin");
    } catch (err) {
      console.error(err);
      if (err?.code === "auth/user-not-found") setErr("No admin found with this email");
      else if (err?.code === "auth/wrong-password") setErr("Invalid password");
      else setErr("Login failed. Check credentials.");
    } finally {
      setLoading(false);
    }
  }

  // ✅ Forgot Password by email
  const handleResetPassword = async () => {
    if (!form.email) return setErr("Please enter your registered admin email.");
    try {
      await sendPasswordResetEmail(auth, form.email);
      alert("Password reset link sent to your email.");
    } catch (err) {
      console.error(err);
      setErr("Reset failed. Email not found.");
    }
  };

  return (
    <div className="auth-screen-wrap">
      <div className="auth-card small">
        <div className="auth-top" style={{ justifyContent: "center" }}>
          <img src="/Logospark1-min.png" alt="logo" className="auth-logo" />
          <div style={{ textAlign: "center" }}>
            <h1 className="auth-title">SPARK ENTERPRISES</h1>
            <div className="auth-sub">Admin Login</div>
          </div>
        </div>

        {err && <div className="auth-error">{err}</div>}

        <form onSubmit={submit} className="auth-form">
          <label className="label">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="input"
            placeholder="admin@yourdomain.com"
            required
          />

          <label className="label">Password</label>
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="input"
            placeholder="Password"
            required
          />

          <div className="auth-bottom">
            <button type="button" className="ghost" onClick={handleResetPassword}>
              ← Forgot Password?
            </button>
          </div>

          <button className="primary-btn" disabled={loading}>
            {loading ? "Please wait…" : "Sign in"}
          </button>
        </form>

        <div className="auth-bottom">
          <button className="ghost" onClick={() => nav("/")}>
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
