import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const data = await api.get("/users/current-user");
        setLoading(false);
      } catch (err) {
        navigate("/");
        console.log(err)
      }
    };

    checkAuth();
  }, []);

  if (loading) return <p>Loading...</p>

  return children
};

export default ProtectedRoute;
