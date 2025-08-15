import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase"; // adjust the path to your firebase config

const NavBar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login"); // redirect to signin after logout
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <div className="p-6 flex justify-between items-center">
      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-3xl font-kode font-bold">
        FORESTPASS
      </h1>

      {/* Show only on Dashboard page */}
      {location.pathname === "/dashboard" && (
        <button
          onClick={handleLogout}
  className="
    px-4 py-2 text-sm
    md:px-6 md:py-2 md:text-base
    sm:px-4 sm:py-2 sm:text-base
    bg-green-600/70 text-white rounded-lg 
    hover:bg-green-900/60 transition-colors
  "
>
          Log Out
        </button>
      )}
    </div>
  );
};

export default NavBar;
