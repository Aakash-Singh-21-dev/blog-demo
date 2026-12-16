import { useState } from 'react'
import { submitFeedback } from '../services/api'

function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in all fields')
      return
    }
    if (message.trim().length < 10) {
      setError('Message must be at least 10 characters')
      return
    }

    setSubmitting(true)
    const data = await submitFeedback(name.trim(), email.trim(), message.trim())
    setSubmitting(false)

    if (data.success) {
      setSuccess(data.message)
      setName('')
      setEmail('')
      setMessage('')
    } else {
      setError(data.message)
    }
  }

  return (
    <div className="container">
      <h1>Contact Us</h1>

      <div className="info-card">
        <p>
          Have a question, suggestion or just want to say hello? We'd love to hear from you. Reach us using the details below, or send us your feedback with the form.
        </p>
        <p><strong>Email:</strong> contact@blog.com</p>
        <p><strong>Phone:</strong> +91 98765 43210</p>
      </div>

      <div className="form-card">
        <h2>Send us feedback</h2>

        {error && <div className="error-box">{error}</div>}
        {success && <div className="success-box">{success}</div>}

        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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

          <button type="submit" disabled={submitting}>
            {submitting ? 'Sending...' : 'Send Feedback'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Contact