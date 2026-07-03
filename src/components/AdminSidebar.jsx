import React from 'react';

function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <div className="sidebar-heading">
        <h4>Admin Controls</h4>
        <p>Quick navigation for operations and reporting.</p>
      </div>
      <ul>
        <li>Revenue overview</li>
        <li>Active sessions</li>
        <li>Ticket audit</li>
        <li>Penalty settings</li>
      </ul>
    </aside>
  );
}

export default AdminSidebar;
