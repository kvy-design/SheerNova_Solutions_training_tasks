import React from "react";
import { NavLink, Outlet } from "react-router-dom";

export default function Settings() {
  return (
    <div>
      <NavLink to="general">General</NavLink>
      {" | "}
      <NavLink to="security">Security</NavLink>
      {" | "}
      <NavLink to="notifications">Notifications</NavLink>

      <hr />

      <Outlet />
    </div>
  );
}
