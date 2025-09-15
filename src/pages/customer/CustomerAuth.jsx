import React, { useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";
import { useNavigate } from "react-router-dom";
import { phoneToLoginEmail } from "../../utils/phoneToLoginEmail";

export default function CustomerAuth(){
  const [tab,setTab] = useState("login");
  const nav = useNavigate();
  const [login,setLogin] = useState({phone:"",password:""});
  const [reg,setReg] = useState({name:"",shopName:"",address:"",phone:"",email:"",password:""});
  const [err,setErr] = useState("");

  const register = async (e)=>{
    e.preventDefault(); setErr("");
    try {
      const fakeEmail = phoneToLoginEmail(reg.phone);
      const res = await createUserWithEmailAndPassword(auth, fakeEmail, reg.password);
      await setDoc(doc(db,"users",res.user.uid), {
        role: "customer", name:reg.name, shopName:reg.shopName, address:reg.address, phone:reg.phone, realEmail:reg.email, createdAt: serverTimestamp()
      });
      nav("/");
    } catch(e){ console.error(e); setErr("Register failed"); }
  };
  const loginFn = async (e)=>{
    e.preventDefault(); setErr("");
    try {
      const fakeEmail = phoneToLoginEmail(login.phone);
      await signInWithEmailAndPassword(auth, fakeEmail, login.password);
      nav("/");
    } catch(e){ console.error(e); setErr("Login failed"); }
  };

  return (
    <div className="center-screen">
      <div className="card" style={{maxWidth:480}}>
        <div style={{display:"flex", gap:8, justifyContent:"center"}}>
          <button onClick={()=>setTab("login")} className="btn">Login</button>
          <button onClick={()=>setTab("register")} className="btn">Register</button>
        </div>
        {tab==="login" ? (
          <form onSubmit={loginFn}>
            {err && <div style={{color:"red"}}>{err}</div>}
            <input className="input" placeholder="Phone" value={login.phone} onChange={e=>setLogin({...login,phone:e.target.value})} />
            <input type="password" className="input mt-2" placeholder="Password" value={login.password} onChange={e=>setLogin({...login,password:e.target.value})} />
            <button className="button btn-customer mt-3">Login</button>
          </form>
        ) : (
          <form onSubmit={register}>
            {err && <div style={{color:"red"}}>{err}</div>}
            <input className="input" placeholder="Name" required value={reg.name} onChange={e=>setReg({...reg,name:e.target.value})} />
            <input className="input mt-2" placeholder="Shop name (optional)" value={reg.shopName} onChange={e=>setReg({...reg,shopName:e.target.value})} />
            <input className="input mt-2" placeholder="Address" value={reg.address} onChange={e=>setReg({...reg,address:e.target.value})} />
            <input className="input mt-2" placeholder="Phone" required value={reg.phone} onChange={e=>setReg({...reg,phone:e.target.value})} />
            <input className="input mt-2" placeholder="Email (optional)" value={reg.email} onChange={e=>setReg({...reg,email:e.target.value})} />
            <input type="password" className="input mt-2" placeholder="Password" required value={reg.password} onChange={e=>setReg({...reg,password:e.target.value})} />
            <button className="button btn-customer mt-3">Register</button>
          </form>
        )}
      </div>
    </div>
  );
}
