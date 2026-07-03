import React, { useState } from 'react';
import KioskPanel from './components/KioskPanel';
import AdminDashboard from './components/AdminDashboard';
import FeatureOverview from './components/FeatureOverview';
import './index.css';
import './App.css';

function App() {
  const [view, setView] = useState('kiosk');
  const [authToken, setAuthToken] = useState(localStorage.getItem('adminToken') || '');

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setAuthToken('');
    setView('kiosk');
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <h2>🚗 Smart-Parking Engine Board</h2>
        <div>
          <button className={view === 'kiosk' ? 'active' : ''} onClick={() => setView('kiosk')}>Kiosk Checkout</button>
          <button className={view === 'admin' ? 'active' : ''} onClick={() => setView('admin')}>Admin Panel</button>
          {authToken && <button onClick={handleLogout} className="logout-btn">Logout</button>}
        </div>
      </nav>
      <main className="content-area">
        {view === 'kiosk' ? (
          <>
            <FeatureOverview />
            <KioskPanel />
          </>
        ) : (
          <AdminDashboard authToken={authToken} setAuthToken={setAuthToken} />
        )}
      </main>
    </div>
  );
}

export default App;