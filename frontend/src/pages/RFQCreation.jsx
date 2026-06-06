import React, { useState, useEffect } from 'react';

function RFQCreation() {
  const [vendors, setVendors] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    product_name: '',
    quantity: 1,
    deadline: '',
    assigned_vendors: []
  });

  const currentUser = JSON.parse(localStorage.getItem('vb_user'))?.fullname || 'System';

  useEffect(() => {
    fetch('http://localhost:8000/api/vendors')
      .then(res => res.json())
      .then(data => setVendors(data));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch(`http://localhost:8000/api/rfqs?user=${currentUser}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    }).then(() => {
      alert('RFQ Published Successfully');
      setFormData({ title: '', product_name: '', quantity: 1, deadline: '', assigned_vendors: [] });
    });
  };

  const handleVendorSelect = (e) => {
    const selected = Array.from(e.target.selectedOptions, option => option.value);
    setFormData({...formData, assigned_vendors: selected});
  };

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Create Request for Quotation (RFQ)</h1>
      
      <div className="card">
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div style={{ gridColumn: 'span 2' }}>
            <label>RFQ Title</label>
            <input type="text" placeholder="e.g. Bulk Laptops for Q3" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
          </div>
          
          <div>
            <label>Product / Service</label>
            <input type="text" placeholder="Product Name" required value={formData.product_name} onChange={e => setFormData({...formData, product_name: e.target.value})} />
          </div>
          
          <div>
            <label>Quantity</label>
            <input type="number" required value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} />
          </div>
          
          <div>
            <label>Submission Deadline</label>
            <input type="date" required value={formData.deadline} onChange={e => setFormData({...formData, deadline: e.target.value})} />
          </div>

          <div style={{ gridColumn: 'span 2' }}>
            <label>Assign Vendors (Multi-select)</label>
            <select multiple style={{ height: '120px' }} onChange={handleVendorSelect}>
              {vendors.map(v => (
                <option key={v._id} value={v.email}>{v.company_name} ({v.category})</option>
              ))}
            </select>
            <small style={{ color: '#7f8c8d' }}>Hold Ctrl/Cmd to select multiple vendors from the database.</small>
          </div>

          <div style={{ gridColumn: 'span 2' }}>
            <button type="submit" style={{ width: '200px' }}>Create &amp; Publish RFQ</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RFQCreation;