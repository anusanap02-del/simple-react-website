import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [messages, setMessages] = useState([]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
    if (submitted) setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please fill out your name, email, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setMessages((prev) => [
      {
        id: Date.now(),
        name: trimmedName,
        email: trimmedEmail,
        message: trimmedMessage,
      },
      ...prev,
    ]);
    setForm({ name: '', email: '', message: '' });
    setSubmitted(true);
  }

  return (
    <section id="contact" className="section">
      <div className="container contact-layout">
        <div>
          <span className="section-eyebrow">Get in Touch</span>
          <h2 className="section-title">Client-Side Contact Form</h2>
          <p className="section-subtitle">
            Validates inputs locally and displays your sent messages right in the browser
            without needing a server.
          </p>

          {messages.length > 0 && (
            <div className="saved-notes" aria-live="polite">
              {messages.map((entry) => (
                <div key={entry.id} className="saved-note-item">
                  <strong>{entry.name}</strong> ({entry.email})
                  <div>{entry.message}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <form className="form-card" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Alex Rivera"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="alex@example.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              placeholder="Write a quick message..."
              value={form.message}
              onChange={handleChange}
            />
          </div>

          {error && <div className="form-error">{error}</div>}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
            Send Message
          </button>

          {submitted && (
            <div className="form-alert" role="status">
              Message recorded locally in your browser!
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
