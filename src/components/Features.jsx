import { FEATURES } from '../data/siteData';

export default function Features() {
  return (
    <section id="features" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Why Static React</span>
          <h2 className="section-title">Everything you need, nothing you don&apos;t</h2>
          <p className="section-subtitle">
            Simple architecture that loads instantly and works without databases or APIs.
          </p>
        </div>

        <div className="grid-3">
          {FEATURES.map((feature) => (
            <article key={feature.id} className="card">
              <div className="card-icon" aria-hidden="true">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
