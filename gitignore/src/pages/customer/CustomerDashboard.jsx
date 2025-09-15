import React from "react";
import Header from "../../components/Header";
import AnnouncementTicker from "../../components/AnnouncementTicker";
export default function CustomerDashboard(){
  return (
    <div>
      <AnnouncementTicker />
      <Header />
      <main className="p-6">
        <h2>Customer Dashboard</h2>
        <p>Products & ordering UI will go here.</p>
      </main>
    </div>
  );
}
