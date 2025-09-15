// src/pages/AuthScreen.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { phoneToLoginEmail } from "../utils/loginId"; // ensure this util exists (phone -> email)

export default function AuthScreen({ role = "wholesaler" }) {
  const nav = useNavigate();
  const [tab, setTab] = useState("login"); // login | register
  const [form, setForm] = useState({ phone: "", password: "", name: "", shopName: "", address: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const title = role === "wholesaler" ? "Wholesaler" : "Customer";

  function setField(k, v) {
    setForm(f => ({ ...f, [k]: v }));
  }

  function normalizePhone(number) {
    // remove non-digits and leading zeros, keep last 10 digits
    const digs = (number || "").replace(/\D/g, "");
    return digs.length > 10 ? digs.slice(-10) : digs;
  }

  async function handleLogin(e) {
    e?.preventDefault();
    setError(""); setLoading(true);
    try {
      const phone = normalizePhone(form.phone);
      if (!phone || phone.length !== 10) throw new Error("Enter a valid 10-digit phone number.");
      const fakeEmail = phoneToLoginEmail(phone);
      await signInWithEmailAndPassword(auth, fakeEmail, form.password);
      nav(`/${role}-dashboard`);
    } catch (err) {
      console.error(err);
      if (err?.code === "auth/user-not-found") setError("No account found. Please register.");
      else if (err?.code === "auth/wrong-password") setError("Invalid password.");
      else setError(err.message || "Login failed. Try again.");
    } finally { setLoading(false); }
  }

  async function handleRegister(e) {
    e?.preventDefault();
    setError(""); setLoading(true);
    try {
      const phone = normalizePhone(form.phone);
      if (!phone || phone.length !== 10) throw new Error("Enter a valid 10-digit phone number.");
      if (form.password.length < 6) throw new Error("Password must be at least 6 characters.");
      const fakeEmail = phoneToLoginEmail(phone);
      const res = await createUserWithEmailAndPassword(auth, fakeEmail, form.password);

      // store profile in firestore
      await setDoc(doc(db, "users", res.user.uid), {
        role,
        phone,
        name: form.name || "",
        shopName: form.shopName || "",
        address: form.address || "",
        createdAt: serverTimestamp(),
      }, { merge: true });

      nav(`/${role}-dashboard`);
    } catch (err) {
      console.error(err);
      if (err?.code === "auth/email-already-in-use") setError("Account already exists. Please login.");
      else setError(err.message || "Registration failed. Try again.");
    } finally { setLoading(false); }
  }

  return (
    <div className="auth-screen-wrap">
      <div className="auth-card">
        <div className="auth-top">
          <img src="/Logospark1-min.png" alt="logo" className="auth-logo" />
          <div>
            <h1 className="auth-title">SPARK ENTERPRISES</h1>
            <div className="auth-sub">{title} Portal</div>
          </div>
        </div>

        <div className="tab-row">
          <button className={`tab ${tab==="login"?"active":""}`} onClick={()=>{setError(""); setTab("login");}}>Login</button>
          <button className={`tab ${tab==="register"?"active":""}`} onClick={()=>{setError(""); setTab("register");}}>Create Account</button>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={tab==="login" ? handleLogin : handleRegister} className="auth-form">
          {/* phone input with +91 prefix visually */}
          <label className="label">Phone</label>
          <div className="phone-row">
            <span className="prefix">+91</span>
            <input
              name="phone"
              value={form.phone}
              onChange={e=>setField("phone", e.target.value)}
              placeholder="e.g. 9876543210"
              className="input"
              inputMode="numeric"
            />
          </div>

          <label className="label">Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={e=>setField("password", e.target.value)}
            placeholder="Enter password"
            className="input"
          />

          {tab === "register" && (
            <>
              <label className="label">Owner / Contact Name</label>
              <input name="name" value={form.name} onChange={e=>setField("name", e.target.value)} className="input" placeholder="Owner name" />
              <label className="label">Shop Name (optional)</label>
              <input name="shopName" value={form.shopName} onChange={e=>setField("shopName", e.target.value)} className="input" placeholder="Shop name" />
              <label className="label">Address (optional)</label>
              <input name="address" value={form.address} onChange={e=>setField("address", e.target.value)} className="input" placeholder="Shop address" />
            </>
          )}

          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? "Please wait…" : tab==="login" ? "Login" : "Create Account"}
          </button>
        </form>

        <div className="auth-bottom">
          <button className="ghost" onClick={()=>window.history.back()}>← Back</button>
          <button className="ghost" onClick={()=>{ setTab(tab==="login"?"register":"login"); setError(""); }}>
            {tab==="login" ? "Don't have account? Create" : "Already have account? Login"}
          </button>
        </div>
      </div>
    </div>
  );
}
