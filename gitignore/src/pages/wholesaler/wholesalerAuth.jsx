import React, { useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";
import { phoneToLoginEmail } from "../../utils/phoneToLoginEmail";
import { useNavigate } from "react-router-dom";

export default function WholesalerAuth(){
  const [tab,setTab] = useState("login");
  const nav = useNavigate();
  // login form
  const [login, setLogin] = useState({phone:"", password:""});
  const [reg, setReg] = useState({name:"", shopName:"", address:"", phone:"", email:"", password:""});
  const [err, setErr] = useState("");

  const handleRegister = async (e)=>{
    e.preventDefault(); setErr("");
    try {
      const fakeEmail = phoneToLoginEmail(reg.phone);
      const res = await createUserWithEmailAndPassword(auth, fakeEmail, reg.password);
      await setDoc(doc(db, "users", res.user.uid), {
      role: "wholesaler",
      name: form.name,
      shopName: form.shopName,
      address: form.address,
      phone: form.phone,
      realEmail: form.email,
      location: form.location || "",   // ✅ optional field
      createdAt: serverTimestamp(),
     });
      nav("/");
    } catch(e){
      console.error(e); setErr("Register failed: " + (e.message||e.code));
    }
  };

  const handleLogin = async (e)=>{
    e.preventDefault(); setErr("");
    try {
      const fakeEmail = phoneToLoginEmail(login.phone);
      await signInWithEmailAndPassword(auth, fakeEmail, login.password);
      nav("/");
    } catch(e){
      console.error(e); setErr("Login failed");
    }
  };

  return (
    <div className="center-screen">
      <div className="card" style={{maxWidth:480}}>
        <div style={{display:"flex", gap:8, justifyContent:"center"}}>
          <button onClick={()=>setTab("login")} className={`btn ${tab==="login"?"":"secondary"}`}>Login</button>
          <button onClick={()=>setTab("register")} className={`btn ${tab==="register"?"":"secondary"}`}>Create Account</button>
        </div>

        {tab==="login" ? (
          <form onSubmit={handleLogin} style={{marginTop:12}}>
            {err && <div style={{color:"red"}}>{err}</div>}
            <input placeholder="Phone (+91...)" value={login.phone} onChange={e=>setLogin({...login, phone:e.target.value})} className="input" />
            <input placeholder="Password" type="password" value={login.password} onChange={e=>setLogin({...login, password:e.target.value})} className="input mt-2" />
            <button className="button btn-wholesaler mt-3" type="submit">Login</button>
          </form>
        ) : (
          <form onSubmit={handleRegister} style={{marginTop:12}}>
            {err && <div style={{color:"red"}}>{err}</div>}
            <input placeholder="Owner name" required value={reg.name} onChange={e=>setReg({...reg,name:e.target.value})} className="input" />
            <input placeholder="Shop name" required value={reg.shopName} onChange={e=>setReg({...reg,shopName:e.target.value})} className="input mt-2" />
            <input placeholder="Address" required value={reg.address} onChange={e=>setReg({...reg,address:e.target.value})} className="input mt-2" />
            <input placeholder="Phone (+91...)" required value={reg.phone} onChange={e=>setReg({...reg,phone:e.target.value})} className="input mt-2" />
            <input placeholder="Contact Email (optional)" value={reg.email} onChange={e=>setReg({...reg,email:e.target.value})} className="input mt-2" />
            <input placeholder="Password" required type="password" value={reg.password} onChange={e=>setReg({...reg,password:e.target.value})} className="input mt-2" />
            <input placeholder="Google Location" required type="Google Location" value={form.location || ""} onChange={handleChange} className="input mt-2" />
            <button className="button btn-wholesaler mt-3" type="submit">Create Account</button>
          </form>
        )}
      </div>
    </div>
  );
}

