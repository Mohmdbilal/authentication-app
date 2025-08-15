// SignUp.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "./Components/NavBar";
import { auth } from "./firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

const SignUp = () => {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); // new loading state

  const handleSignup = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true); // show spinner
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, {
        displayName: username || `${firstName} ${lastName}`
      });

      
      setTimeout(() => {
        navigate("/login");
      }, 1000);

    } catch (err) {
      setError(err.message);
      setLoading(false); // stop spinner on error
    }
  };

  return (
    <div
      className="w-full min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: "url('/images/background.png')" }}
    >
      <div className="absolute top-0 left-0 w-full z-10">
        <NavBar />
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center min-h-screen px-4 text-white gap-8 pt-[80px] md:pt-0">
        <h1 className="text-center md:text-left text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold font-kode max-w-2xl px-2">
          Unlock the gateway to your digital forest
        </h1>

        <div className="w-full max-w-[420px] sm:max-w-[500px] bg-white/20 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-lg mx-4 relative">
          {loading && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-3xl z-20">
              <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          <form className="flex flex-col gap-4" onSubmit={handleSignup}>
            <h2 className="text-left text-white font-bold font-kode text-2xl p-3">
              Sign up
            </h2>

            {error && <p className="text-red-400">{error}</p>}

            <input placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="p-3 pl-6 rounded-full bg-[#e6f0e7] text-black outline-none" />
            <input placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} className="p-3 pl-6 rounded-full bg-[#e6f0e7] text-black outline-none" />
            <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="p-3 pl-6 rounded-full bg-[#e6f0e7] text-black outline-none" />
            <input placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="p-3 pl-6 rounded-full bg-[#e6f0e7] text-black outline-none" />
            <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="p-3 pl-6 rounded-full bg-[#e6f0e7] text-black outline-none" />
            <input placeholder="Confirm Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="p-3 pl-6 rounded-full bg-[#e6f0e7] text-black outline-none" />

            <button type="submit" className="mt-2 p-3 rounded-full bg-green-800/80 text-white backdrop-blur-sm hover:bg-green-900/80 transition">
              Create
            </button>

            <p className="text-xs text-white text-center mt-2">
              Already have an account?{" "}
              <button type="button" onClick={() => navigate("/login")} className="font-bold hover:underline">
                Sign in
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
