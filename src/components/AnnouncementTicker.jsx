import React, { useEffect, useState } from "react";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

export default function AnnouncementTicker() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const q = query(collection(db, "announcements"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setItems(snap.docs.map(d => d.data().text || d.data().message || ""));
    }, (err) => {
      console.error("AnnouncementTicker snapshot err", err);
    });
    return () => unsub();
  }, []);
  if (!items.length) return null;
  return (
    <div className="bg-yellow-400 text-black py-2 overflow-hidden">
      <div className="marquee">{items.join(" ◈ ")}</div>
    </div>
  );
}
