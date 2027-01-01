import React from "react";
import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import Settings from "./pages/Settings";
import General from "./pages/General";
import Notifications from "./pages/Notifications";
import Security from "./pages/Security";
import About from "./pages/About";
import Home from "./pages/Home";

export default function TabLayout() {
  return (
    <div className="mt-4 border">
      <BrowserRouter>
        <nav className="flex gap-5">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/settings/general">Settings</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>

        <hr />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/settings" element={<Settings />}>
            <Route path="general" element={<General />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="security" element={<Security />} />
          </Route>
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
