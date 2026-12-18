import { useState } from "react";
import { Navigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Message from "../components/Message";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { user, login } = useAuth();
  const location = useLocation();
  const from = location.state?.from || "/";
  const notice = location.state?.notice;

  const [showNotice, setShowNotice] = useState(true);

  // Logged in (now or already)? Go back to where the user came from.
  if (user) return <Navigate to={from} replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter both email and password");
      return;
    }

    setSubmitting(true);
    const data = await login(email.trim(), password);

    if (!data.success) {
      setError(data.message);
      setSubmitting(false);
    }
    // On success, `user` is now set and the redirect above takes us to `from`
  }

  return (
    <div className="form-card">
      <h1>Login</h1>

      {notice && showNotice && (
        <Message type="info" onClose={() => setShowNotice(false)}>
          {notice}
        </Message>
      )}
      {error && (
        <Message type="error" onClose={() => setError("")}>
          {error}
        </Message>
      )}

      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Your password"
        />

        <button type="submit" disabled={submitting}>
          {submitting ? "Logging in..." : "Login"}
        </button>
      </form>
      <p className="form-switch">
        Don't have an account?{" "}
        <Link to="/signup" state={location.state}>
          Sign up
        </Link>
      </p>
    </div>
  );
}

export default Login;
