import { Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import LearnMoreServices from "./components/LearnMoreServices";

import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/services" element={<LearnMoreServices />} />
    </Routes>
  );
}

export default App;