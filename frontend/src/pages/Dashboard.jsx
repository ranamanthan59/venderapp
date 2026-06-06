import React, { useState, useEffect } from 'react';
import { Activity, FileText, ShoppingCart, CheckCircle, TrendingUp, MessageSquare, Bot } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

function Dashboard() {
  const [stats, setStats] = useState({ pending_approvals: 0, active_rfqs: 0, vendors: 0, pos: 0 });
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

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

  const handleAiAsk = async (e) => {
    e.preventDefault();
    if (!aiQuery) return;
    setIsAiLoading(true);
    setAiResponse('');
    
    try {
      const res = await fetch('http://localhost:8000/api/ai/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: aiQuery })
      });
      const data = await res.json();
      setAiResponse(data.response);
    } catch (err) {
      setAiResponse("Sorry, my AI circuit is offline. Is the backend running?");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Procurement Dashboard</h1>
        <div style={{ background: '#2ecc71', color: 'white', padding: '5px 15px', borderRadius: '20px', fontSize: '14px', fontWeight: 'bold' }}>
          ✨ AI-Powered ERP Mode Active
        </div>
      </div>
      
      {/* KPI Cards */}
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

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '20px' }}>
        {/* Main Chart */}
        <div className="card" style={{ height: '400px' }}>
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

        {/* AI ASSISTANT PANEL */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', border: '1px solid #3498db' }}>
          <h3><Bot size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} /> AI Procurement Assistant</h3>
          <p style={{ fontSize: '13px', color: '#7f8c8d', marginTop: '5px' }}>Ask me anything about your spend, vendors, or approvals.</p>
          
          <div style={{ flex: 1, background: '#f8f9fa', borderRadius: '8px', padding: '15px', marginTop: '15px', overflowY: 'auto', fontSize: '14px' }}>
            {aiResponse ? (
              <div style={{ color: '#2c3e50' }}><strong>AI:</strong> {aiResponse}</div>
            ) : (
              <div style={{ color: '#95a5a6', fontStyle: 'italic' }}>Try: "What is our total spend?" or "Recommend a vendor"</div>
            )}
            {isAiLoading && <div style={{ color: '#3498db' }}>AI is thinking...</div>}
          </div>

          <form onSubmit={handleAiAsk} style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
            <input 
              type="text" 
              placeholder="Type your question..." 
              value={aiQuery} 
              onChange={(e) => setAiQuery(e.target.value)}
              style={{ flex: 1 }}
            />
            <button type="submit" style={{ width: '80px' }}><MessageSquare size={18} /></button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;