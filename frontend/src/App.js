import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Departments from "./pages/Departments";
import JobRoles from "./pages/JobRoles";
import Employees from "./pages/Employees";
import Users from "./pages/Users";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/jobroles" element={<JobRoles />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/users" element={<Users />} />
      </Routes>
    </BrowserRouter>
  );
}
