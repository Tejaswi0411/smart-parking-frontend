import React, { useState, useEffect } from 'react';
import AdminSidebar from './AdminSidebar';

function AdminDashboard({ authToken, setAuthToken }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [metrics, setMetrics] = useState(null);
  const [loginError, setLoginError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch('http://localhost:8089/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('adminToken', data.token);
        setAuthToken(data.token);
      } else {
        setLoginError('Invalid verification credentials.');
      }
    } catch (err) {
      setLoginError('Could not contact authentication database.');
    }
  };

  const fetchMetrics = async () => {
    try {
      const res = await fetch('http://localhost:8089/api/admin/dashboard', {
        headers: { 'Authorization': authToken }
      });
      if (res.ok) {
        const data = await res.json();
        setMetrics(data);
      } else {
        setAuthToken('');
      }
    } catch (err) {
      console.error("Error updating metric dashboards:", err);
    }
  };

  useEffect(() => {
    if (authToken) fetchMetrics();
  }, [authToken]);

  if (!authToken) {
    return (
      <div className="card login-card">
        <h3>🔑 System Administration Login</h3>
        {loginError && <p className="error-text">{loginError}</p>}
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username:</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password:</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn-primary">Unlock Dashboard</button>
        </form>
      </div>
    );
  }

  if (!metrics) return <p>Loading protected operational metrics...</p>;

  return (
    <div className="admin-container">
      <div className="admin-grid">
        <AdminSidebar />
        <div>
          <h3>Centralized Operational Dashboard</h3>
          <div className="grid-metrics">
            <div className="metric-card"><h5>Total Revenue</h5><h2>₹{metrics.totalRevenue.toFixed(2)}</h2></div>
            <div className="metric-card"><h5>Total Vehicles Settled</h5><h2>{metrics.totalTransactions}</h2></div>
            <div className="metric-card"><h5>Lost Tickets Registered</h5><h2>{metrics.lostTicketsCount}</h2></div>
          </div>

          <h4>System Audit Log (MySQL Storage Table)</h4>
          <table className="data-table">
            <thead>
              <tr>
                <th>Tx ID</th>
                <th>Duration (Mins)</th>
                <th>Ticket Status</th>
                <th>Collected Amount</th>
              </tr>
            </thead>
            <tbody>
              {metrics.transactionsList.map((tx) => (
                <tr key={tx.id}>
                  <td>#{tx.id}</td>
                  <td>{tx.totalMinutes} mins</td>
                  <td>{tx.ticketLost ? "⚠️ Lost Penalty" : "Standard"}</td>
                  <td><strong>₹{tx.finalFee.toFixed(2)}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;