import React from "react";
import { useNavigate } from "react-router-dom";
export default function Landing(){
  const nav = useNavigate();
  return (
    <div className="center-screen">
      <div className="card">
        <img src="Logospark1-min.png" alt="logo" className="brand-logo" />
        <div className="brand-title">SPARK ENTERPRISES</div>
        <div className="brand-sub">Welcome — select how you want to login</div>

        <div className="btn-group">
          <button onClick={()=>nav("/admin-auth")} className="button btn-admin">🔑 Admin Login</button>
          <button onClick={()=>nav("/wholesaler-auth")} className="button btn-wholesaler">🏬 Wholesaler Login / Register</button>
          <button onClick={()=>nav("/customer-auth")} className="button btn-customer">👥 Customer Login / Register</button>
        </div>

        <div className="footer">© {new Date().getFullYear()} Spark Enterprises</div>
      </div>
    </div>
  );
}
