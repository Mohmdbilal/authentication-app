// GetStarted.jsx
import React from "react"; 
import { useNavigate } from "react-router-dom";
import NavBar from "./Components/NavBar";

const GetStarted = () => {
  const navigate = useNavigate();

  return (
    <div
      className="w-full h-screen bg-cover bg-center relative"
      style={{ backgroundImage: "url('/images/background.png')" }}
    >
      {/* Navbar */}
      <div className="absolute top-0 left-0 w-full">
        <NavBar />
      </div>

      {/* Center content */}
      <div className="flex flex-col items-center justify-center h-full text-center px-4 text-white">
        <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-3xl font-semibold font-kode max-w-2xl">
          Step into your digital forest
        </h1>

        {/* Buttons */}
        <div className="mt-6 flex flex-col md:flex-row gap-4">
          {/* Sign Up */}
          <button
            onClick={() => navigate("/signup")}
            className="w-40 sm:w-45 h-12 sm:h-14 bg-white rounded-xl flex justify-center items-center hover:scale-105 transition-transform"
          >
            <span className="text-black font-kode font-semibold text-base sm:text-lg">
              Sign Up
            </span>
          </button>

          {/* Sign In */}
          <button
            onClick={() => navigate("/login")}
            className="w-40 sm:w-45 h-12 sm:h-14 bg-transparent border-2 border-white rounded-xl flex justify-center items-center hover:scale-105 transition-transform"
          >
            <span className="text-white font-kode font-semibold text-base sm:text-lg">
              Sign In
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GetStarted;
