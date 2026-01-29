import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("isAuth");
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Welcome to Dashboard 🎉</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;
