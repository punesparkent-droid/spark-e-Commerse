import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar({ links = [] }) {
  return (
    <aside style={{ width: 220 }} className="bg-gray-800 min-h-screen text-white p-3">
      <nav className="space-y-2">
        {links.map(l => (
          <NavLink key={l.to} to={l.to}
            className={({isActive}) => `block p-2 rounded ${isActive ? "bg-gray-700" : "hover:bg-gray-700"}`}>
            {l.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
