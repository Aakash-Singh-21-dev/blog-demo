import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { submitFeedback } from "../services/api";
import { saveDraft, loadDraft, clearDraft } from "../utils/feedbackDraft";
import Message from "../components/Message";

function Contact() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  const [nameEdit, setNameEdit] = useState(null); // null = user hasn't typed a name
  const [emailTyped, setEmailTyped] = useState(""); // only used when logged out
  const [message, setMessage] = useState(loadDraft); // restores a saved draft, if any
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Logged in: name from the session (editable), email from the session (locked)
  // Logged out: whatever the visitor types
  const name = nameEdit ?? (user ? user.name : "");
  const email = user ? user.email : emailTyped;

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name.trim() || !email.trim()) {
      setError("Please fill in all fields");
      return;
    }

    if (message.trim().length < 10) {
      setError("Message must be at least 10 characters");
      return;
    }

    // Not logged in: save ONLY the message, then go to the login page
    if (!user) {
      saveDraft(message);
      navigate("/login", {
        state: {
          from: "/contact",
          notice:
            "Please log in to send your feedback. Your message has been saved.",
        },
      });
      return;
    }

    setSubmitting(true);
    const data = await submitFeedback(name.trim(), message.trim());
    setSubmitting(false);

    if (data.success) {
      setSuccess(data.message);
      clearDraft();
      setMessage("");
      setNameEdit(null);
    } else if (data.login_required) {
      // The server says the session has ended
      await logout();
      setError(
        "Your session has expired. Please log in again, then send your message.",
      );
    } else {
      setError(data.message);
    }
  }

  return (
    <div className="container">
      <h1>Contact Us</h1>

      <div className="info-card">
        <p>
          Have a question, suggestion or just want to say hello? We'd love to
          hear from you. Reach us using the details below, or send us your
          feedback with the form.
        </p>
        <p>
          <strong>Email:</strong> contact@blog.com
        </p>
        <p>
          <strong>Phone:</strong> +91 98765 43210
        </p>
      </div>

      <div className="form-card">
        <h2>Send us feedback</h2>

        {!user && !loading && (
          <p className="hint">
            You'll be asked to log in when you send. Your message will be saved,
            and your name and email will be filled in from your account
            afterwards.
          </p>
        )}

        {error && (
          <Message type="error" onClose={() => setError("")}>
            {error}
          </Message>
        )}
        {success && (
          <Message type="success" onClose={() => setSuccess("")}>
            {success}
          </Message>
        )}

        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setNameEdit(e.target.value)}
            placeholder="Your name"
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmailTyped(e.target.value)}
            disabled={!!user}
            placeholder="you@example.com"
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            rows="5"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your feedback here..."
          />

          <button type="submit" disabled={submitting || loading}>
            {submitting ? "Sending..." : "Send Feedback"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
