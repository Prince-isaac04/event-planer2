import React, { useState } from "react";
import "./SignIn.css";
import { Link, useNavigate } from "react-router-dom";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {

    e.preventDefault();

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    alert("Login successful!");
    return;
  };

  navigate("/Tasks");
  
  const passwordReminder = () => {
    alert("Hint: Your password should be at least 8 characters long.");
  };

  return (
    <div className="signin-page">
      <div className="signin-box">
        <h2>Enter your profile detail to get started</h2>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {/* Show/Hide toggle */}
            <span
              className="toggle"
              onClick={() => setShowPassword(!showPassword)}
            > 
              {showPassword ? "👁️" : "🙈"}
            </span>
          </div>

          
          <button type="submit" className="signin-btn">Sign In</button>
        </form>
            <p>
                If you don't have an account yet, click the sign up button
            </p>

        <div className="links">
          <button className="link-btn" onClick={passwordReminder}>
            Password Reminder
          </button>

          <Link to="/SignUp" className="link-btn">
          Signup
          </Link>
        </div>
      </div>
    </div>
  );
}
