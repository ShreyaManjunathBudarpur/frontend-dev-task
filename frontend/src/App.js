// src/App.js (updated)
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  // toggle for demonstration; later replaced by token logic
  const [isLoggedIn] = useState(!!localStorage.getItem('token'));

  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm mb-4">
        <div className="container">
          <NavLink className={({isActive}) => "navbar-brand fw-bold " + (isActive ? "text-primary" : "")} to="/">MyTasks</NavLink>
          <div>
            {!isLoggedIn ? (
              <>
                <NavLink className={({isActive}) => "btn me-2 " + (isActive ? "btn-primary" : "btn-outline-primary")} to="/login">Login</NavLink>
                <NavLink className={({isActive}) => "btn " + (isActive ? "btn-success" : "btn-primary")} to="/register">Register</NavLink>
              </>
            ) : (
              <>
                <NavLink className={({isActive}) => "btn me-2 " + (isActive ? "btn-primary" : "btn-outline-primary")} to="/dashboard">Dashboard</NavLink>
                <button className="btn btn-danger" onClick={() => { localStorage.removeItem('token'); window.location.reload(); }}>Logout</button>
              </>
            )}
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;
