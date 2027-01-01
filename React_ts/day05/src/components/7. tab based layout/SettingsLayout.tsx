import { NavLink, Outlet } from "react-router-dom";

export default function SettingsLayout() {
  return (
    <div>
      <h1>Settings</h1>

      <div className="flex gap-5 my-4">
        <NavLink to="general">General</NavLink>
        <NavLink to="notifications">Notifications</NavLink>
        <NavLink to="security">Security</NavLink>
      </div>

      <Outlet />
    </div>
  );
}
