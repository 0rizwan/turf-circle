import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import { CreateMatch } from "./pages/CreateMatch";
import MatchDetails from "./pages/MatchDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/create" element={<CreateMatch />} />
      <Route path="/match/:id" element={<MatchDetails />} />
    </Routes>
  );
}

export default App;