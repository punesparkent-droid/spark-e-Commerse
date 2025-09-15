import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { collection, query, where, getDocs } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function WholesalerLogin(){
  const [form,setForm]=useState({ phone:"", password:"" });
  const [err,setErr]=useState(""); const [loading,setLoading]=useState(false);
  const nav = useNavigate();

  const submit = async e => {
    e.preventDefault(); setErr(""); setLoading(true);
    try {
      const digits = form.phone.replace(/\D/g,"");
      if (digits.length !== 10) throw new Error("Enter 10-digit phone.");
      const phoneWithPrefix = form.phone.startsWith("+91") ? form.phone : `+91${digits}`;
      const q = query(collection(db,"users"), where("phone","==",phoneWithPrefix));
      const snap = await getDocs(q);
      if (snap.empty) throw new Error("No account found with this phone.");
      const data = snap.docs[0].data();
      const email = data.realEmail;
      if (!email) throw new Error("No email linked. Contact admin.");
      await signInWithEmailAndPassword(auth, email, form.password);
      nav("/wholesaler-dashboard");
    } catch (e) {
      console.error(e);
      setErr(e.message || "Login failed.");
    } finally { setLoading(false); }
  };

  return (
    <div style={{minHeight:"100vh", display:"grid", placeItems:"center", background:"#f3f4f6"}}>
      <form onSubmit={submit} style={{width:420, background:"#fff", padding:20, borderRadius:10}}>
        <h3>Wholesaler Login</h3>
        {err && <div style={{color:"#b91c1c"}}>{err}</div>}
        <label>Phone</label>
        <div style={{display:"flex",gap:8, marginBottom:8}}>
          <div style={{padding:8, background:"#f1f5f9", borderRadius:6}}>+91</div>
          <input value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} placeholder="9876543210" style={{flex:1,padding:8}} />
        </div>
        <label>Password</label>
        <input type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} style={{width:"100%",padding:8,marginBottom:12}} />
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10}}>
          <button type="button" onClick={()=>nav("/forgot-password/wholesaler")} style={{background:"transparent", color:"#2563eb", border:"none"}}>Forgot password?</button>
        </div>
        <button type="submit" disabled={loading} style={{width:"100%",padding:10, background:"#2563eb", color:"#fff", borderRadius:8}}>Login</button>
      </form>
    </div>
  );
}
