// Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "./Components/NavBar";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

const Dashboard = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        navigate("/login"); // redirect to signin if not logged in
      } else {
        setUserName(user.displayName || user.email);
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  return (
    <div
      className="w-full h-screen bg-cover bg-center relative"
      style={{ backgroundImage: "url('/images/background.png')" }}
    >
      <div className="absolute top-0 left-0 w-full">
        <NavBar />
      </div>

      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-3xl font-kode text-white font-bold mb-4">
          Welcome, {userName}
        </h1>
        <p className="text-white mb-6">You are successfully logged in.</p>
      </div>
    </div>
  );
};

export default Dashboard;
