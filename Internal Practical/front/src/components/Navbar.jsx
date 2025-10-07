import React from "react";

export default function Navbar() {
  return (
    <nav className="w-full bg-gray-300 bg-opacity-80 py-4 px-8 flex items-center justify-between shadow-lg fixed top-0 left-0 z-50 bg-white-300">
      <h2 className="text-2xl font-bold text-red-600 tracking-wide">Netflix Clone</h2>
      {/* Add more nav items here if needed */} 
      {/* add contacts and about */}
      <div className="text-blue-600 font-bold">Contacts</div>
      <div className="text-blue-600 font-bold">About</div>
      <div className="text-blue-600 font-bold">Profile</div>
    </nav>
  );
}