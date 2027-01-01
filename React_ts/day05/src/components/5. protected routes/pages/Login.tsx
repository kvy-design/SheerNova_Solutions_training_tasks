import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/account/dashboard";
  function handleLogin() {
    login();
    navigate(from, { replace: true });
  }

  return (
    <div>
      <h1>Welcome to Login</h1>

      <button
        className="bg-black text-white p-1 px-2 mx-2 rounded-md"
        onClick={handleLogin}
      >
        Login
      </button>
    </div>
  );
}
