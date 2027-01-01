import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  function login() {
    navigate("/dashboard");
  }

  return (
    <button onClick={login}>
      Login
    </button>
  );
}