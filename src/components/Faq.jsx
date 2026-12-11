import { useState } from 'react';
import { FAQ_ITEMS } from '../data/siteData';

export default function Faq() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Questions</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <div className="faq-answer">{item.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
