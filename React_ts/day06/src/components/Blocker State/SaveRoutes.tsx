import React from "react";
import {
  BrowserRouter,
  createBrowserRouter,
  Link,
  Route,
  RouterProvider,
  Routes,
} from "react-router-dom";
import SaveForm from "./SaveForm";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div>
        <h1>ex 11</h1>
        <Link to="/save">Go to Save form</Link>
      </div>
    ),
  },
  {
    path: "/save",
    element: <SaveForm />,
  },
  {
    path: "/login",
    element: <h1>Login</h1>,
  },
]);
export default function SaveRoutes() {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}
