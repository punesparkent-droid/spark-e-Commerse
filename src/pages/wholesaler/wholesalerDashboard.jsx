import React from "react";
import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";
import Inventory from "./Inventory";
import AnnouncementTicker from "../../components/AnnouncementTicker";
import { useAuthContext } from "../../contexts/AuthContext";

export default function WholesalerDashboard(){
  const links = [
    {to:"/", label:"Dashboard"},
    {to:"/inventory", label:"Inventory"},
    {to:"/announcements", label:"Announcements"},
    {to:"/profile", label:"Profile"},
  ];
  return (
    <div>
      <AnnouncementTicker />
      <Header />
      <div className="flex">
        <Sidebar links={links} />
        <main className="flex-1 p-6">
          <Inventory />
        </main>
      </div>
    </div>
  );
}
