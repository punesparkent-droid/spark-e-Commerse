import React from "react";
import { BRAND } from "../config/brand";
import { useAuthContext } from "../contexts/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Header() {
  const { profile, user } = useAuthContext();

  return (
    <header className="bg-gray-900 text-white px-4 py-3 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <img src={BRAND.logoSrc} alt="logo" style={{height:44}}/>
        <div className="font-bold text-lg">{BRAND.name}</div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-sm">
          {profile ? `${profile.shopName || profile.name}` : (user?.email || user?.phoneNumber || "")}
        </div>
        <button className="bg-red-600 px-3 py-1 rounded" onClick={() => signOut(auth)}>Logout</button>
      </div>
    </header>
  );
}
