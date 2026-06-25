import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import UserHome from "./pages/UserHome";
import Dashboard from "./pages/Dashboard";
import TaskList from "./pages/TaskList";
import CalendarPage from "./pages/CalendarPage";
import TechnicianAssignment from "./pages/TechnicianAssignment";
import PartsInventory from "./pages/PartsInventory";
import StatusUpdate from "./pages/StatusUpdate";
import AlertSystem from "./pages/AlertSystem";
import MaintenanceHistory from "./pages/MaintenanceHistory";
import ExportReport from "./pages/ExportReport";
import PhotoUpload from "./pages/PhotoUpload";
import AdminPanel from "./pages/AdminPanel";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/userhome" element={<UserHome />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tasks" element={<TaskList />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/technicians" element={<TechnicianAssignment />} />
        <Route path="/inventory" element={<PartsInventory />} />
        <Route path="/status" element={<StatusUpdate />} />
        <Route path="/alerts" element={<AlertSystem />} />
        <Route path="/history" element={<MaintenanceHistory />} />
        <Route path="/reports" element={<ExportReport />} />
        <Route path="/photos" element={<PhotoUpload />} />
        <Route path="/admin" element={<AdminPanel />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;