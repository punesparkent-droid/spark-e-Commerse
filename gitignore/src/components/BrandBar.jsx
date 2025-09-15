import React from "react";
import { BRAND } from "../config/brand";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";

export default function BrandBar() {
  return (
    <header className="flex items-center justify-between px-4 py-3 bg-gray-900 text-white shadow-md">
      {/* Left: Logo + Name */}
      <div className="flex items-center gap-3">
        <img
          src={BRAND.logoSrc || "Logospark1-min.png"}
          alt="logo"
          className="h-10 w-10 object-contain rounded"
        />
        <span className="font-bold text-xl">{BRAND.name}</span>
      </div>

      {/* Right: Logout */}
      <button
        onClick={() => signOut(auth)}
        className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm"
      >
        Logout
      </button>
    </header>
  );
}
