import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const [isAuthChecked, setIsAuthChecked] = useState(null);

  useEffect(() => {
    const token = Cookies.get("SessionToken");
    console.log("ProtectedRoute: token =", token);
    if (!token) {
      navigate("/", { replace: true });
    } else {
      setIsAuthChecked(true);
    }
  }, [navigate]);
  if (isAuthChecked === null) {
    return null;
  }
  return children;
};
export default ProtectedRoute;
