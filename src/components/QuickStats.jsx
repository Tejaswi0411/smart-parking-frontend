import React from 'react';

function QuickStats({ receipt }) {
  if (!receipt) {
    return null;
  }

  return (
    <section className="info-card quick-stats">
      <div className="card-heading">
        <h4>Instant Payment Summary</h4>
        <p>Get a clean overview of the current checkout receipt.</p>
      </div>
      <div className="stats-grid">
        <div>
          <span>Final Fee</span>
          <strong>₹{receipt.finalFee.toFixed(2)}</strong>
        </div>
        <div>
          <span>Duration</span>
          <strong>{receipt.totalMinutes} mins</strong>
        </div>
        <div>
          <span>Penalty</span>
          <strong>{receipt.ticketLost ? 'Applied' : 'None'}</strong>
        </div>
      </div>
    </section>
  );
}

export default QuickStats;
