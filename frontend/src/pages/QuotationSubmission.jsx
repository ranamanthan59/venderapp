import React, { useState, useEffect } from 'react';

function QuotationSubmission() {
  const [rfqs, setRfqs] = useState([]);
  const [formData, setFormData] = useState({
    rfq_id: '',
    unit_price: 0,
    delivery_days: 15,
    warranty_months: 12,
    notes: ''
  });

  const currentUser = JSON.parse(localStorage.getItem('vb_user')) || { fullname: 'Guest Vendor', email: 'vendor@example.com' };

  useEffect(() => {
    fetch('http://localhost:8000/api/rfqs')
      .then(res => res.json())
      .then(data => setRfqs(data.filter(r => r.status === 'Open')));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedRfq = rfqs.find(r => r._id === formData.rfq_id);
    
    fetch('http://localhost:8000/api/quotations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...formData,
        rfq_title: selectedRfq.title,
        vendor_email: currentUser.email,
        vendor_name: currentUser.fullname
      })
    }).then(res => {
      if (res.ok) {
        alert('Quotation Submitted Successfully!');
        setFormData({ rfq_id: '', unit_price: 0, delivery_days: 15, warranty_months: 12, notes: '' });
      }
    });
  };

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Vendor Portal: Submit Quotation</h1>
      
      <div className="card">
        <h3>Submit Your Bid</h3>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px' }}>
          <div style={{ gridColumn: 'span 2' }}>
            <label>Select RFQ</label>
            <select required value={formData.rfq_id} onChange={e => setFormData({...formData, rfq_id: e.target.value})}>
              <option value="">-- Choose RFQ --</option>
              {rfqs.map(r => <option key={r._id} value={r._id}>{r.title} (Deadline: {r.deadline})</option>)}
            </select>
          </div>
          
          <div>
            <label>Unit Price ($)</label>
            <input type="number" required value={formData.unit_price} onChange={e => setFormData({...formData, unit_price: e.target.value})} />
          </div>
          
          <div>
            <label>Delivery Timeline (Days)</label>
            <input type="number" required value={formData.delivery_days} onChange={e => setFormData({...formData, delivery_days: e.target.value})} />
          </div>
          
          <div>
            <label>Warranty Period (Months)</label>
            <input type="number" value={formData.warranty_months} onChange={e => setFormData({...formData, warranty_months: e.target.value})} />
          </div>

          <div style={{ gridColumn: 'span 2' }}>
            <label>Notes / Comments</label>
            <textarea rows="4" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})}></textarea>
          </div>

          <div style={{ gridColumn: 'span 2' }}>
            <button type="submit" style={{ width: '200px', background: '#2ecc71' }}>Submit Quotation</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default QuotationSubmission;