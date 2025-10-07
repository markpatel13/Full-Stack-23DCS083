// 1st side bar
// import React from 'react';
// import { slide as Menu } from 'react-burger-menu';
// import './Sidebar.css';

// export default props => {
//   return (
//     <Menu>
//       <a className="menu-item" href="/">
//         Home
//       </a>
//       <a className="menu-item" href="/salads">
//         Salads
//       </a>
//       <a className="menu-item" href="/pizzas">
//         Pizzas
//       </a>
//       <a className="menu-item" href="/desserts">
//         Desserts
//       </a>
//     </Menu>
//   );
// };


// import React, { useState } from "react";
// import { FaHome, FaUserAlt, FaSignOutAlt, FaBars, FaCog } from "react-icons/fa";
// import { IoCloseSharp } from 'react-icons/io5'

// const Sidebar = () => {

//   const [isOpen, setIsOpen] = useState(false)
//   return (
//     <div className="flex">
//       <div className={`fixed top-0 left-0 h-full bg-gray-800 transition-width duration-300 text-white
//       ${isOpen ? "w-64" : "w-20"}
//       `}>
//         <div className="flex justify-between items-center p-4">
//           <h2 className={`text-xl font-bold md:block ${isOpen ? "block" : "hidden"}`}>MyApp</h2>
//           {/* Mobile Toggle Button */}
//           <button className="block md:hidden" onClick={() => setIsOpen(!isOpen)}>
//             {isOpen ? <IoCloseSharp size={24} /> : <FaBars size={24} />}
//           </button>

//           {/* Desktop Toggle Button (optional) */}
//           <button className="hidden md:block" onClick={() => setIsOpen(!isOpen)}>
//             {isOpen ? <IoCloseSharp size={24} /> : <FaBars size={24} />}
//           </button>

//         </div>

//         <nav className="mt-4">
//           <ul>
//             <li className="flex items-center p-4 hover:bg-gray-700 cursor-pointer">
//               <FaHome size={24} />
//               <span className={`ml-4  md:block ${isOpen ? "block" : "hidden"}`}>Home</span>

//             </li>
//             <li className="flex items-center p-4 hover:bg-gray-700 cursor-pointer">
//               <FaUserAlt size={24} />
//               <span className={`ml-4  md:block ${isOpen ? "block" : "hidden"}`}>Profile</span>

//             </li>
//             <li className="flex items-center p-4 hover:bg-gray-700 cursor-pointer">
//               <FaCog size={24} />
//               <span className={`ml-4  md:block ${isOpen ? "block" : "hidden"}`}>Settings</span>

//             </li>
//             <li className="flex items-center p-4 hover:bg-gray-700 cursor-pointer">
//               <FaSignOutAlt size={24} />
//               <span className={`ml-4  md:block ${isOpen ? "block" : "hidden"}`}>Logout</span>

//             </li>
//           </ul>
//         </nav>
//       </div>
//       {/* dashboard */}
//       <div className="ml-20 md:ml-64 p-8 bg-gray-100 min-h-screen flex-1">
//         <h2 className="text-2xl font-bold">Dashboard</h2>
//         <p>Dashboard to the right side</p>
//       </div>
//     </div>
//   )
// }

// export default Sidebar;

import React, { useState } from "react";
import { FaHome, FaUserAlt, FaSignOutAlt, FaBars, FaCog } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-gray-100">
      
      {!isOpen && (
        <button
          className="fixed top-4 left-4 z-20 text-white bg-gray-800 p-2 rounded-md shadow-lg"
          onClick={() => setIsOpen(true)}
        >
          <FaBars size={24} />
        </button>
      )}

     
      <div
        className={`fixed top-0 left-0 h-full bg-gray-800 text-white transition-transform duration-300 z-30
        ${isOpen ? "translate-x-0" : "-translate-x-full"} w-64`}
      >
        
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 className="text-xl font-bold">MyApp</h2>
          <button onClick={() => setIsOpen(false)}>
            <IoCloseSharp size={24} />
          </button>
        </div>

        
        <nav className="mt-4">
          <ul>
            <li className="flex items-center p-4 hover:bg-gray-700 cursor-pointer">
              <FaHome size={24} />
              <span className="ml-4">Home</span>
            </li>
            <li className="flex items-center p-4 hover:bg-gray-700 cursor-pointer">
              <FaUserAlt size={24} />
              <span className="ml-4">Profile</span>
            </li>
            <li className="flex items-center p-4 hover:bg-gray-700 cursor-pointer">
              <FaCog size={24} />
              <span className="ml-4">Settings</span>
            </li>
            <li className="flex items-center p-4 hover:bg-gray-700 cursor-pointer">
              <FaSignOutAlt size={24} />
              <span className="ml-4">Logout</span>
            </li>
          </ul>
        </nav>
      </div>

     
      <div className="mt-20 ml-66">
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <p>Dashboard content goes here</p>
      </div>
    </div>
  );
};

export default Sidebar;


