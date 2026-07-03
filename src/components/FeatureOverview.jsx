import React from 'react';

function FeatureOverview() {
  const features = [
    {
      title: 'Automated Billing',
      description: 'Calculate parking fees instantly based on entry, exit, and penalties.'
    },
    {
      title: 'Lost Ticket Handling',
      description: 'Apply secure lost-ticket penalty rules with a single checkbox.'
    },
    {
      title: 'Admin Insights',
      description: 'Monitor revenue, transactions, and ticket status in one place.'
    }
  ];

  return (
    <section className="info-card feature-overview">
      <div className="card-heading">
        <h4>Core Application Features</h4>
        <p>Designed for fast kiosk checkout and powerful admin control.</p>
      </div>
      <div className="feature-grid">
        {features.map((feature) => (
          <div key={feature.title} className="feature-item">
            <strong>{feature.title}</strong>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeatureOverview;
