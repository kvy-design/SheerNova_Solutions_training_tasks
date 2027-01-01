import { useAuth } from "../context/AuthProvider";

const Dashboard = () => {
  const { logout } = useAuth();

  return (
    <div>
      <h1>Dashboard</h1>

      <p>Welcome to the Dashboard!</p>

      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Dashboard;
