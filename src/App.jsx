import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Assignments from "./pages/Assignments";
import Profile from "./pages/Profile";
import PowerPoint from "./pages/PowerPoint";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/assignments" element={<Assignments />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/powerpoint" element={<PowerPoint />} />
      </Routes>
    </Router>
  );
}

export default App;