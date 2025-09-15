import React from "react";
import { BRAND } from "../config/brand";
export default function Footer(){
  return (
    <footer className="bg-gray-900 text-white py-4 mt-6">
      <div className="container mx-auto px-4 text-center">
        <div>© {new Date().getFullYear()} {BRAND.name}</div>
        <div className="text-sm mt-2">Call: {BRAND.phone} • {BRAND.email}</div>
      </div>
    </footer>
  );
}
