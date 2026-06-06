import React, { useState, useEffect } from 'react';
import { Activity, FileText, ShoppingCart, CheckCircle, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

function Dashboard() {
  const [stats, setStats] = useState({ pending_approvals: 0, active_rfqs: 0, vendors: 0, pos: 0 });

  // Mock data for charts - in real app this comes from /api/stats
  const chartData = [
    { name: 'Mon', spend: 4000 },
    { name: 'Tue', spend: 3000 },
    { name: 'Wed', spend: 2000 },
    { name: 'Thu', spend: 2780 },
    { name: 'Fri', spend: 1890 },
  ];

  useEffect(() => {
    fetch('http://localhost:8000/api/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error("Failed to fetch stats"));
  }, []);

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Procurement Dashboard</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div className="card" style={{ borderLeft: '4px solid #f39c12' }}>
          <h3><CheckCircle size={20} /> Pending</h3>
          <h2 style={{ fontSize: '2rem', marginTop: '10px' }}>{stats.pending_approvals}</h2>
        </div>
        <div className="card" style={{ borderLeft: '4px solid #3498db' }}>
          <h3><FileText size={20} /> RFQs</h3>
          <h2 style={{ fontSize: '2rem', marginTop: '10px' }}>{stats.active_rfqs}</h2>
        </div>
        <div className="card" style={{ borderLeft: '4px solid #2ecc71' }}>
          <h3><ShoppingCart size={20} /> Vendors</h3>
          <h2 style={{ fontSize: '2rem', marginTop: '10px' }}>{stats.vendors}</h2>
        </div>
        <div className="card" style={{ borderLeft: '4px solid #9b59b6' }}>
          <h3><TrendingUp size={20} /> Total POs</h3>
          <h2 style={{ fontSize: '2rem', marginTop: '10px' }}>{stats.pos}</h2>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div className="card" style={{ height: '350px' }}>
          <h3>Spending Trend (Weekly)</h3>
          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="spend" fill="#3498db" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card" style={{ height: '350px' }}>
          <h3>RFQ Success Rate</h3>
          <ResponsiveContainer width="100%" height="90%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="spend" stroke="#2ecc71" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;