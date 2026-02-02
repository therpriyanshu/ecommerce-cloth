import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { setAuth } from "../utils/auth";
import "../styles/login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    let newErrors = {};

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!password.match(/^(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)) {
      newErrors.password =
        "Password must be 8 characters with number & special character";
    }

    if (!mobile.match(/^[0-9]{10}$/)) {
      newErrors.mobile = "Mobile number must be exactly 10 digits";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const res = await api.post("/login", {
        email: email.trim(),
        password: password.trim(),
        mobile: mobile.trim(),
      });

      console.log("Login Success:", res.data);

      setAuth(res.data.token, res.data.userName);

      navigate("/productlist");
    } catch (err) {
      console.log("Login Error:", err.response);

      alert(
        err.response?.data?.message ||
          "Login failed, please enter valid credentials",
      );
    }
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleLogin}>
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <input
          type="text"
          placeholder="Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />
        {errors.mobile && <p className="error">{errors.mobile}</p>}

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
