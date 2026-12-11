import { useState } from 'react';

export default function Hero() {
  const [count, setCount] = useState(0);

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <span className="hero-badge">100% Frontend • React + Vite</span>
          <h1>A clean, simple React website with zero backend.</h1>
          <p>
            Fast, responsive, and easy to customize. Built entirely with client-side
            React components, interactive state, and modern CSS—ready to deploy as static files.
          </p>
          <div className="hero-actions">
            <a href="#showcase" className="btn btn-primary">
              Explore Showcase
            </a>
            <a href="#contact" className="btn btn-secondary">
              Try Contact Form
            </a>
          </div>
        </div>

        <aside className="hero-card" aria-label="Interactive state demo">
          <div className="hero-card-header">
            <span>Interactive Client State</span>
            <span className="status-pill">● No Server</span>
          </div>

          <div className="counter-box">
            <div className="counter-value">{count}</div>
            <div className="counter-label">Local clicks stored in React state</div>
          </div>

          <div className="counter-controls">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setCount((c) => Math.max(0, c - 1))}
            >
              −
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setCount((c) => c + 1)}
            >
              + Increment
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setCount(0)}
            >
              Reset
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
