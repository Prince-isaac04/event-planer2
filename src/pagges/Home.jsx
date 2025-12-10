import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";

export default function Home({ username = "User" }) {
  return (
    <div className="home-page">
      <div className="welcome-card">
        <h1>Welcome, {username}!</h1>
        <p>We're glad to have you here. Start planning your tasks and stay productive!</p>

        <div className="button_divs">
          <button>About the Software</button>

          <Link to="/About_dev">
          <button>About the Developer</button>
          </Link>
          

          {/* Correct Link */}
          <Link to="/SignIn">
            <button>Sign up / Sign in</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
