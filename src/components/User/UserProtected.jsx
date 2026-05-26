import { Navigate } from "react-router-dom";

const UserProtected = ({ children }) => {
  const token = localStorage.getItem("userToken");

  if (!token) {
    return <Navigate to="/user/login" />;
  }

  return children;
};

export default UserProtected;