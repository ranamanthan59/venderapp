import React, { useState, useEffect } from 'react';
import { ShieldAlert, ShieldCheck, Shield } from 'lucide-react';

function VendorManagement() {
  const [vendors, setVendors] = useState([]);
  const [formData, setFormData] = useState({
    company_name: '',
    contact_person: '',
    email: '',
    phone: '',
    gst_number: '',
    category: ''
  });

  const currentUser = JSON.parse(localStorage.getItem('vb_user'))?.fullname || 'System';

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = () => {
    fetch('http://localhost:8000/api/vendors')
      .then(res => res.json())
      .then(data => setVendors(data));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch(`http://localhost:8000/api/vendors?user=${currentUser}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    }).then(() => {
      alert('Vendor Registered');
      setFormData({ company_name: '', contact_person: '', email: '', phone: '', gst_number: '', category: '' });
      fetchVendors();
    });
  };

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Vendor Management &amp; Risk Profiling</h1>
      
      <div className="card">
        <h3>Register New Vendor</h3>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '15px' }}>
          <input type="text" placeholder="Company Name" required value={formData.company_name} onChange={e => setFormData({...formData, company_name: e.target.value})} />
          <input type="text" placeholder="Contact Person" required value={formData.contact_person} onChange={e => setFormData({...formData, contact_person: e.target.value})} />
          <input type="email" placeholder="Email Address" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
          <input type="tel" placeholder="Phone Number" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
          <input type="text" placeholder="GST Number" required value={formData.gst_number} onChange={e => setFormData({...formData, gst_number: e.target.value})} />
          <select required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
            <option value="">Vendor Category</option>
            <option value="hardware">IT Hardware</option>
            <option value="software">Software &amp; Licensing</option>
            <option value="services">Services</option>
            <option value="supplies">Office Supplies</option>
          </select>
          <div style={{ gridColumn: 'span 2' }}>
            <button type="submit" style={{ width: '200px' }}>Register Vendor</button>
          </div>
        </form>
      </div>

      <div className="card">
        <h3>Active Vendors with AI Risk Scoring</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', marginTop: '15px' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #ecf0f1' }}>
              <th style={{ padding: '10px' }}>Company</th>
              <th style={{ padding: '10px' }}>Category</th>
              <th style={{ padding: '10px' }}>Risk Profile</th>
              <th style={{ padding: '10px' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {vendors.map(v => (
              <tr key={v._id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '12px 10px' }}>
                  <strong>{v.company_name}</strong><br/>
                  <span style={{ fontSize: '12px', color: '#7f8c8d' }}>{v.email}</span>
                </td>
                <td style={{ padding: '10px' }}>{v.category}</td>
                <td style={{ padding: '10px' }}>
                  <span style={{ 
                    background: v.risk_color + '22', 
                    color: v.risk_color, 
                    padding: '5px 12px', 
                    borderRadius: '15px', 
                    fontSize: '12px', 
                    fontWeight: 'bold',
                    border: `1px solid ${v.risk_color}`
                  }}>
                    {v.risk_score === 'Low Risk' ? <ShieldCheck size={14} style={{verticalAlign:'middle', marginRight:'5px'}}/> : <ShieldAlert size={14} style={{verticalAlign:'middle', marginRight:'5px'}}/>}
                    {v.risk_score}
                  </span>
                </td>
                <td style={{ padding: '10px' }}>
                  <span style={{ background: '#2ecc71', color: 'white', padding: '3px 8px', borderRadius: '12px', fontSize: '12px' }}>{v.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default VendorManagement;