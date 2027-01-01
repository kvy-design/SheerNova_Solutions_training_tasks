import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <p>Sorry, this page does not exist.</p>

      <button onClick={() => navigate("/")}>Go Home</button>
    </div>
  );
}
