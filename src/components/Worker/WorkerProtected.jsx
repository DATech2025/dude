import { Navigate } from "react-router-dom";

export default function WorkerProtected({ children }) {
  const isAuth = localStorage.getItem("workerToken");
  return isAuth ? children : <Navigate to="/worker/login" />;
}