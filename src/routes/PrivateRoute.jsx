import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/api";
import { getToken } from "../utils/auth";

export default function PrivateRoute({ children }) {
  const [isValid, setIsValid] = useState(null);

  useEffect(() => {
    const checkToken = async () => {
      try {
        const token = getToken();

        if (!token) {
          setIsValid(false);
          return;
        }

        const res = await api.get("/validateToken", {
          headers: {
            authorization: `Bearer ${token}`,
          },
        });

        if (res.data.isValid) {
          setIsValid(true);
        } else {
          setIsValid(false);
        }
      } catch {
        setIsValid(false);
      }
    };

    checkToken();
  }, []);

  if (isValid === null) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return isValid ? children : <Navigate to="/login" />;
}
