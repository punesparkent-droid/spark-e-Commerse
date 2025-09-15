import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import AnnouncementTicker from "../../components/AnnouncementTicker";
import { collection, query, getDocs, limit } from "firebase/firestore";
import { db } from "../../firebase";


export default function AdminDashboard(){
  const [stats,setStats] = useState({ann:0, users:0, orders:0});
  useEffect(()=> {
    (async ()=>{
      try {
        const a = await getDocs(query(collection(db,"announcements"), limit(1)));
        const u = await getDocs(query(collection(db,"users"), limit(1)));
        const o = await getDocs(query(collection(db,"orders"), limit(1)));
        setStats({ann: a.size, users:u.size, orders:o.size});
      } catch(e){ console.error("AdminDashboard:", e); }
    })();
  },[]);
  return (
    <div>
      <AnnouncementTicker />
      <Header />
      <main className="p-6">
        <h2>Admin Dashboard</h2>
        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="card">Announcements: {stats.ann}</div>
          <div className="card">Users: {stats.users}</div>
          <div className="card">Orders: {stats.orders}</div>
        </div>
      </main>
    </div>
  );
}
