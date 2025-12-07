import { useState } from "react";
import { useNavigate } from "react-router-dom";
import leftImage from "../../assets/login.jpg"; // Update with your path
import "../styles/Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loginDetails, setLoginDetails] = useState({ email: "", password: "" });

  const handleLogin = (e) => {
    const { name, value } = e.target;
    setLoginDetails({ ...loginDetails, [name]: value });
  };

  const handleLogSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify(loginDetails)
      });

      const result = await response.json();
      if (response.ok) {
        localStorage.setItem("token", result.token);
        localStorage.setItem("role", result.role);

        alert("Login Successful");

        if (result.role === "doctor") {
          navigate("/DocDashboard"); 
        } else if (result.role === "patient") {
          navigate("/PatientDash");
        } else if (result.role === "admin") {
          navigate("/AdminDashboard"); 
        }
      } else {
        alert("Login failed: " + result.message); 
      }
    } catch (error) {
      console.error("Login error", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="modern-split">
      <div className="modern-img">
        <img src={leftImage} alt="Care" />
      </div>
      <div className="modern-content-bg">
        <form className="vertical-form" onSubmit={handleLogSubmit}>
          <h2 className="big-login-heading">Sign in to your account</h2>
          <div className="login-block">
            <label htmlFor="email" className="input-label">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              className="modern-input2"
              value={loginDetails.email}
              onChange={handleLogin}
              required
              autoComplete="username"
              placeholder="Enter your email"
            />
          </div>
          <div className="login-block">
            <label htmlFor="password" className="input-label">Password</label>
            <div className="pass-input-row">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                id="password"
                className="modern-input2"
                value={loginDetails.password}
                onChange={handleLogin}
                required
                autoComplete="current-password"
                placeholder="Enter your password"
              />
              <span
                className="field-icon eye"
                onClick={() => setShowPassword((v) => !v)}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg width="23" height="22" fill="none" viewBox="0 0 24 24">
                    <path d="M12 19c-7 0-10-7-10-7s3-7 10-7 10 7 10 7-3 7-10 7zm0-12c-5.5 0-8.5 5.2-8.5 5.2s3 5.2 8.5 5.2 8.5-5.2 8.5-5.2-3-5.2-8.5-5.2zm0 7.2A2 2 0 1012 9a2 2 0 000 4z" fill="#2485ff"/>
                  </svg>
                ) : (
                  <svg width="23" height="22" fill="none" viewBox="0 0 24 24">
                    <path d="M1 1l22 22M9.26 9.27A2 2 0 0112 9c1.11 0 2 .9 2 2 0 .38-.11.73-.29 1.03M4.55 4.53C2.37 6.24 1 8 1 8s3 7 11 7c2.11 0 3.97-.51 5.58-1.38M12 5c7 0 10 7 10 7s-1.37 1.76-3.55 3.47" stroke="#2485ff" strokeWidth="2"/>
                  </svg>
                )}
              </span>
            </div>
          </div>
          <div className="modern-links-row">
            <span
              className="forgot-link"
              onClick={() => navigate("/forgot-password")}
            >
              Forgot Password?
            </span>
          </div>
          <button type="submit" className="modern-login-btn">
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
