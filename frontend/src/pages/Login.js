import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import { LockKeyhole, Mail, Activity, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext.js";

export default function Login() {
  const { user, login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (user) return <Navigate to="/" replace />;

  const handleLogin = async event => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email.trim(), password);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-brand">
          <Activity size={30} />
          <h2>MediCare</h2>
        </div>
        <div>
          <h1>Welcome to MediCare</h1>
          <p>A smarter way to manage hospital operations, patients, doctors and appointments.</p>
        </div>
        <small>© {new Date().getFullYear()} MediCare Hospital Management System</small>
      </div>

      <div className="login-right">
        <div className="login-card">
          <h1>Sign In</h1>
          <p>Enter your account details to continue.</p>

          {error && <div className="alert" role="alert">{error}</div>}

          <form onSubmit={handleLogin}>
            <label className="form-group">
              <span>Email Address</span>
              <div className="input-icon">
                <Mail size={19} />
                <input type="email" autoComplete="username" placeholder="Enter your email"
                  value={email} onChange={e => setEmail(e.target.value)} required />
              </div>
            </label>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-icon">
                <LockKeyhole size={19} />
                <input id="password" type={showPassword ? "text" : "password"} autoComplete="current-password"
                  placeholder="Enter your password" value={password}
                  onChange={e => setPassword(e.target.value)} required />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}>
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <button type="submit" className="add-patient-btn login-submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="login-note">No account? Ask your hospital administrator.</p>
        </div>
      </div>
    </div>
  );
}
