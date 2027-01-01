import React from "react";
import { Outlet, NavLink } from "react-router-dom";

export default function DashBoardLayout() {
  return (
    <div>
      <h1 className="text-xl font-bold text-center">Dashboard</h1>
      <div className="flex">
        <div className="border-r p-1 mr-2 ml-1 flex flex-col ">
          <NavLink to="/dashboard/settings">Settings</NavLink>
          <NavLink to="/dashboard/profile">Profile</NavLink>
          <NavLink to="/dashboard/overview">Overview</NavLink>
        </div>
        <div>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
