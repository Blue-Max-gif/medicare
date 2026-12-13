
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  LockKeyhole,
  Mail,
  Activity,
  Eye,
  EyeOff
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Invalid email or password."
        );
      }

      if (!data.token || !data.user) {
        throw new Error(
          "The server returned an incomplete login response."
        );
      }

      localStorage.setItem("medicareToken", data.token);

      localStorage.setItem(
        "medicareUser",
        JSON.stringify(data.user)
      );

      setUser(data.user);

      navigate("/", { replace: true });

    } catch (err) {
      console.error("Login error:", err);

      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to MediCare server. Check that the backend is running."
          : err.message
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-left">

        <div className="login-brand">
          <div className="login-logo">
            <Activity size={30} />
          </div>
          <h2>MediCare</h2>
        </div>

        <div className="login-welcome">
          <h1>Welcome to MediCare</h1>
          <p>
            A smarter way to manage hospital operations,
            patients, doctors and appointments.
          </p>
        </div>

        <div className="login-footer">
          © 2026 MediCare Hospital Management System
        </div>

      </div>

      <div className="login-right">

        <div className="login-card">

          <div className="login-heading">
            <h1>Sign In</h1>
            <p>Enter your account details to continue.</p>
          </div>

          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>

            <div className="login-input-group">
              <label>Email Address</label>

              <div className="login-input-wrapper">
                <Mail size={19} />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="login-input-group">
              <label>Password</label>

              <div className="login-input-wrapper">
                <LockKeyhole size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>

          </form>

          <div className="login-bottom">
            <p>
              Secure access to MediCare Hospital Management System
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
