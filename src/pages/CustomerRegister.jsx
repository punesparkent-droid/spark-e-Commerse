import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp, collection, query, where, getDocs } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function CustomerRegister(){
  const [form,setForm] = useState({ name:"", address:"", phone:"", email:"", password:"", location:"" });
  const [err,setErr]=useState(""); const [loading,setLoading]=useState(false);
  const nav = useNavigate();
  const onChange = e => setForm(p=>({...p,[e.target.name]:e.target.value}));

  const submit = async e => {
    e.preventDefault(); setErr("");
    const required = ["name","address","phone","email","password","location"];
    for (let k of required) if (!form[k]) return setErr("Please fill all required fields (including location).");
    const digits = form.phone.replace(/\D/g,"");
    if (digits.length !== 10) return setErr("Enter valid 10-digit phone.");

    setLoading(true);
    try {
      const phoneWithPrefix = form.phone.startsWith("+91") ? form.phone : `+91${digits}`;
      const q = query(collection(db,"users"), where("phone","==", phoneWithPrefix));
      const snap = await getDocs(q);
      if (!snap.empty) throw new Error("Phone already registered. Try login.");

      const res = await createUserWithEmailAndPassword(auth, form.email, form.password);
      await setDoc(doc(db, "users", res.user.uid), {
        role: "customer",
        name: form.name,
        address: form.address,
        phone: phoneWithPrefix,
        realEmail: form.email,
        location: form.location,
        createdAt: serverTimestamp()
      });
      nav("/customer-dashboard");
    } catch (e) {
      console.error(e);
      setErr(e.message || "Registration failed.");
    } finally { setLoading(false); }
  };

  return (
    <div style={{minHeight:"100vh", display:"grid", placeItems:"center", padding:24, background:"#f3f4f6"}}>
      <form onSubmit={submit} style={{width:420, background:"#fff", padding:20, borderRadius:10}}>
        <h3>Customer — Create account</h3>
        {err && <div style={{color:"#b91c1c"}}>{err}</div>}
        <label>Full Name *</label>
        <input name="name" value={form.name} onChange={onChange} style={{width:"100%",padding:8,marginBottom:8}} />
        <label>Address *</label>
        <input name="address" value={form.address} onChange={onChange} style={{width:"100%",padding:8,marginBottom:8}} />
        <label>Phone (10 digits) *</label>
        <div style={{display:"flex", gap:8, marginBottom:8}}>
          <div style={{padding:8, background:"#f1f5f9", borderRadius:6}}>+91</div>
          <input name="phone" value={form.phone} onChange={onChange} placeholder="9876543210" style={{flex:1,padding:8}} />
        </div>
        <label>Email *</label>
        <input type="email" name="email" value={form.email} onChange={onChange} style={{width:"100%",padding:8,marginBottom:8}} />
        <label>Password *</label>
        <input type="password" name="password" value={form.password} onChange={onChange} style={{width:"100%",padding:8,marginBottom:8}} />
        <label>Google Location (mandatory) *</label>
        <input name="location" value={form.location} onChange={onChange} placeholder="Paste Maps link" style={{width:"100%",padding:8,marginBottom:12}} />
        <button type="submit" style={{width:"100%",padding:10, background:"#16a34a", color:"#fff", borderRadius:8}}>Create account</button>
      </form>
    </div>
  );
}
