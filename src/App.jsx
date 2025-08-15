import { Routes, Route } from "react-router-dom";
import GetStarted from "./GetStarted";
import SignUp from "./SignUp";
import SignIn from "./SignIn";
import DashBoard from "./DashBoard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<GetStarted />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/login" element={<SignIn />} />
      <Route path="/dashboard" element={<DashBoard />} />
    </Routes>
  );
}

export default App;
