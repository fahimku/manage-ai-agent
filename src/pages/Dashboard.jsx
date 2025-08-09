import React from 'react';
import Layout from '../Components/Layout';

function Dashboard() {
  return (
    <Layout>
      <h2 style={{ fontWeight: 700, marginBottom: 16 }}>Welcome to your Dashboard</h2>
      <p style={{ color: '#555' }}>This is your main dashboard page. Use the sidebar to navigate.</p>
    </Layout>
  );
}

export default Dashboard;
