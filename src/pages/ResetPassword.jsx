// src/pages/ResetPassword.jsx
import React, { useEffect, useState } from "react";
import { verifyPasswordResetCode, confirmPasswordReset } from "firebase/auth";
import { auth } from "../firebase";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const oobCode = searchParams.get("oobCode");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [status, setStatus] = useState({ loading: true, error: "", ok: "" });
  const nav = useNavigate();

  useEffect(() => {
    if (!oobCode) {
      setStatus({ loading: false, error: "Invalid reset link (missing code).", ok: "" });
      return;
    }

    (async () => {
      try {
        // verify the oobCode and get the email associated
        const e = await verifyPasswordResetCode(auth, oobCode);
        setEmail(e);
        setStatus({ loading: false, error: "", ok: "" });
      } catch (err) {
        console.error("verifyPasswordResetCode:", err);
        setStatus({ loading: false, error: "This reset link is invalid or expired.", ok: "" });
      }
    })();
  }, [oobCode]);

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setStatus({ loading: true, error: "", ok: "" });

    if (!password || password.length < 6) {
      setStatus({ loading: false, error: "Password must be at least 6 characters.", ok: "" });
      return;
    }
    if (password !== confirm) {
      setStatus({ loading: false, error: "Passwords do not match.", ok: "" });
      return;
    }

    try {
      await confirmPasswordReset(auth, oobCode, password);
      setStatus({ loading: false, error: "", ok: "Password updated — redirecting to login..." });
      setTimeout(() => nav("/"), 1400);
    } catch (err) {
      console.error("confirmPasswordReset:", err);
      setStatus({ loading: false, error: "Could not update password. Try again.", ok: "" });
    }
  };

  if (status.loading) return <div style={{padding:24}}>Loading…</div>;

  return (
    <div style={{minHeight:"100vh", display:"grid", placeItems:"center", padding:24, background:"#f3f4f6"}}>
      <form onSubmit={handleSubmit} style={{width:420, background:"#fff", padding:20, borderRadius:10, boxShadow:"0 8px 30px rgba(0,0,0,0.06)"}}>
        <h2 style={{marginTop:0}}>Set a new password</h2>

        {status.error && <div style={{color:"#b91c1c", marginBottom:8}}>{status.error}</div>}
        {status.ok && <div style={{color:"green", marginBottom:8}}>{status.ok}</div>}

        <div style={{marginBottom:8}}>Account: <b>{email || "—"}</b></div>

        <input type="password" placeholder="New password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:"100%",padding:10,marginBottom:8}} />
        <input type="password" placeholder="Confirm new password" value={confirm} onChange={e=>setConfirm(e.target.value)} style={{width:"100%",padding:10,marginBottom:12}} />

        <button type="submit" style={{width:"100%",padding:10, background:"#2563eb", color:"#fff", borderRadius:8}}>Update password</button>
      </form>
    </div>
  );
}
