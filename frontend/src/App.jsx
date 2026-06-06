import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';

// Import Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import VendorManagement from './pages/VendorManagement';
import RFQCreation from './pages/RFQCreation';
import QuotationSubmission from './pages/QuotationSubmission';
import QuotationComparison from './pages/QuotationComparison';
import ApprovalWorkflow from './pages/ApprovalWorkflow';
import PurchaseOrder from './pages/PurchaseOrder';
import ActivityLogs from './pages/ActivityLogs';
import Reports from './pages/Reports';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('vb_user');
    if (savedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setIsAuthenticated(true);
    setUser(userData);
    localStorage.setItem('vb_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('vb_user');
  };

  if (!isAuthenticated) {
    return (
      <Router>
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <div style={{ display: 'flex', fontFamily: 'sans-serif', height: '100vh' }}>
        {/* Sidebar Navigation - Only shown when logged in */}
        <nav style={{ width: '250px', background: '#2c3e50', color: 'white', padding: '20px', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ color: '#ecf0f1', marginBottom: '30px' }}>VendorBridge</h2>
          <ul style={{ listStyleType: 'none', padding: 0, flex: 1 }}>
            <li><Link to="/dashboard" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px 0' }}>🏠 Dashboard</Link></li>
            <li><Link to="/vendors" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px 0' }}>🤝 Vendors</Link></li>
            <li><Link to="/rfq" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px 0' }}>📝 RFQs</Link></li>
            <li><Link to="/quotation-submit" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px 0' }}>📤 Submit Quote</Link></li>
            <li><Link to="/quotation-compare" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px 0' }}>⚖️ Compare Quotes</Link></li>
            <li><Link to="/approvals" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px 0' }}>✅ Approvals</Link></li>
            <li><Link to="/purchase-order" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px 0' }}>💰 POs &amp; Invoices</Link></li>
            <li><Link to="/logs" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px 0' }}>📜 Activity Logs</Link></li>
            <li><Link to="/reports" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px 0' }}>📊 Reports</Link></li>
          </ul>
          <div style={{ marginTop: 'auto', borderTop: '1px solid #34495e', paddingTop: '10px' }}>
            <p style={{ fontSize: '14px', marginBottom: '5px' }}>👤 {user?.fullname}</p>
            <button onClick={handleLogout} style={{ background: '#e74c3c', fontSize: '12px', padding: '5px' }}>Logout</button>
          </div>
        </nav>

        {/* Main Content Area */}
        <main style={{ flex: 1, padding: '20px', background: '#ecf0f1', overflowY: 'auto' }}>
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/vendors" element={<VendorManagement />} />
            <Route path="/rfq" element={<RFQCreation />} />
            <Route path="/quotation-submit" element={<QuotationSubmission />} />
            <Route path="/quotation-compare" element={<QuotationComparison />} />
            <Route path="/approvals" element={<ApprovalWorkflow />} />
            <Route path="/purchase-order" element={<PurchaseOrder />} />
            <Route path="/logs" element={<ActivityLogs />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;