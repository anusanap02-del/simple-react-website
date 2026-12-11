import { useState } from 'react';
import { SHOWCASE_ITEMS } from '../data/siteData';

const CATEGORIES = ['All', 'Design', 'Components', 'Templates'];

export default function Showcase() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  const visibleItems =
    activeCategory === 'All'
      ? SHOWCASE_ITEMS
      : SHOWCASE_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="showcase" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Interactive Demo</span>
          <h2 className="section-title">Filterable Showcase</h2>
          <p className="section-subtitle">
            Switch categories or expand a card—handled smoothly in browser memory.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter showcase items">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-pill ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid-2">
          {visibleItems.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <article key={item.id} className="card">
                <span className="tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>

                <button
                  type="button"
                  className="card-btn"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                >
                  {isExpanded ? 'Hide details ▲' : 'Read details ▼'}
                </button>

                {isExpanded && <p className="card-details">{item.details}</p>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
