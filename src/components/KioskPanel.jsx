import React, { useState } from 'react';
import QuickStats from './QuickStats';

function KioskPanel() {
  const [entryTime, setEntryTime] = useState('');
  const [exitTime, setExitTime] = useState('');
  const [ticketLost, setTicketLost] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!entryTime || !exitTime) return alert("Please specify valid timestamps.");

    try {
      // Connects directly to our active Eclipse instance running on 8089
      const res = await fetch('http://localhost:8089/api/parking/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ entryTime, exitTime, ticketLost })
      });
      const data = await res.json();
      setReceipt(data);
    } catch (err) {
      console.error("Communication error with backend server:", err);
    }
  };

  return (
    <div className="card">
      <h3>Customer Self-Checkout Kiosk</h3>
      <form onSubmit={handleCheckout}>
        <div className="form-group">
          <label>Entry Timestamp:</label>
          <input type="datetime-local" value={entryTime} onChange={(e) => setEntryTime(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Exit Timestamp:</label>
          <input type="datetime-local" value={exitTime} onChange={(e) => setExitTime(e.target.value)} required />
        </div>
        <div className="form-checkbox">
          <label>
            <input type="checkbox" checked={ticketLost} onChange={(e) => setTicketLost(e.target.checked)} />
            Lost Ticket Penalty Applies
          </label>
        </div>
        <button type="submit" className="btn-primary">Generate Final Invoice</button>
      </form>

      {receipt && (
        <>
          <div className="receipt-box">
            <h4>🧾 Transaction Invoice</h4>
            <p><strong>Total Duration:</strong> {receipt.totalMinutes} Mins ({Math.ceil(receipt.totalMinutes / 60)} Hrs)</p>
            <p><strong>Lost Ticket Status:</strong> {receipt.ticketLost ? "Yes" : "No"}</p>
            <hr />
            <h3>Final Parking Fee: ₹{receipt.finalFee.toFixed(2)}</h3>
          </div>
          <QuickStats receipt={receipt} />
        </>
      )}
    </div>
  );
}

export default KioskPanel;