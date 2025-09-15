// src/pages/ForgotPassword.jsx
import React, { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(""); setError(""); setLoading(true);

    try {
      const actionCodeSettings = {
        // When user clicks the link in email, they will be redirected to this URL
        // and Firebase will append oobCode and mode query params.
        url: window.location.origin + "/reset-password",
        handleCodeInApp: true,
      };

      await sendPasswordResetEmail(auth, email, actionCodeSettings);
      setMsg("Reset link sent — check your email. Open the link to set a new password in the app.");
    } catch (err) {
      console.error("sendPasswordResetEmail:", err);
      if (err.code === "auth/user-not-found") setError("No user found with this email.");
      else if (err.code === "auth/invalid-email") setError("Invalid email.");
      else setError("Could not send reset link. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{minHeight:"100vh", display:"grid", placeItems:"center", padding:24, background:"#f3f4f6"}}>
      <form onSubmit={handleSubmit} style={{width:420, background:"#fff", padding:20, borderRadius:10, boxShadow:"0 8px 30px rgba(0,0,0,0.06)"}}>
        <h2 style={{marginTop:0}}>Forgot Password</h2>

        {msg && <div style={{color:"green",marginBottom:8}}>{msg}</div>}
        {error && <div style={{color:"#b91c1c",marginBottom:8}}>{error}</div>}

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your registered email"
          required
          style={{width:"100%",padding:10,marginBottom:12,borderRadius:8,border:"1px solid #e5e7eb"}}
        />

        <button type="submit" disabled={loading} style={{width:"100%",padding:10, background:"#2563eb", color:"#fff", borderRadius:8}}>
          {loading ? "Sending..." : "Send reset link"}
        </button>

        <button type="button" onClick={()=>nav(-1)} style={{marginTop:10, width:"100%", padding:10, background:"#e5e7eb", borderRadius:8}}>
          ← Back
        </button>
      </form>
    </div>
  );
}
