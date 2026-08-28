import { useDispatch } from "react-redux";
import type { AppDispatch } from "../redux/store";
import { fetchMe } from "../redux/slices/authSlice";

const Dashboard = () => {
  const dispatch = useDispatch<AppDispatch>();

  const handleGetMe = () => {
    dispatch(fetchMe());
  };

  return (
    <div>
      <h1>Dashboard</h1>

      <button onClick={handleGetMe}>
        Get Me
      </button>
    </div>
  );
};

export default Dashboard;