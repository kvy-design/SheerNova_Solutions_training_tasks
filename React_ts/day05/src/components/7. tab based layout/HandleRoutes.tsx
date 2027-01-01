import React from "react";
import { Route } from "react-router-dom";
import SettingsLayout from "./SettingsLayout";
import { General, Notifications, Security } from "./SettingsPages";

export default function HandleRoutes() {
  return (
    <Route path="/settings" element={<SettingsLayout />}>
      <Route path="general" element={<General />} />
      <Route path="notifications" element={<Notifications />} />
      <Route path="security" element={<Security />} />
    </Route>
  );
}
