import React, { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";

export default function AdminAnnouncements(){
  const [text, setText] = useState("");
  const [audience, setAudience] = useState("all"); // all/wholesaler/customer
  const submit = async (e)=>{
    e.preventDefault();
    if(!text) return;
    await addDoc(collection(db,"announcements"), { text, audience, createdAt: serverTimestamp() });
    setText("");
    alert("Saved");
  };
  return (
    <div style={{padding:16}}>
      <h2>Post Announcement</h2>
      <form onSubmit={submit} style={{maxWidth:640}}>
        <textarea value={text} onChange={e=>setText(e.target.value)} rows={4} className="input w-full" placeholder="Announcement text" />
        <div style={{marginTop:8}}>
          <select value={audience} onChange={e=>setAudience(e.target.value)} className="input">
            <option value="all">All</option>
            <option value="wholesaler">Wholesalers</option>
            <option value="customer">Customers</option>
          </select>
        </div>
        <button className="button btn-admin mt-3">Publish</button>
      </form>
    </div>
  );
}
