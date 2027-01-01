import React, { useContext } from "react";
import { AuthContx } from "../context/AuthContext";

export default function UseAuthCont() {
  const authContext = useContext(AuthContx);
  if (!authContext) throw new Error("AuthProvider is missing!");
  const { user, isAuthenticated, login, logout } = authContext;

  return (
    <div className="border-3 border-green-700 p-5 w-100 ">
      {isAuthenticated ? (
        <div>
          <h2 className="font-semibold text-2xl text-green-700">
            Welcome, {user?.name}!
          </h2>

          <button className="px-3 py-2 bg-blue-600 text-white" onClick={logout}>
            Log Out
          </button>
        </div>
      ) : (
        <div>
          <h2 className="font-semibold text-2xl text-red-600">
            You are not logged in.
          </h2>

          <button className="px-3 py-2 bg-red-600 text-white" onClick={login}>
            Log In
          </button>
        </div>
      )}
    </div>
  );
}
