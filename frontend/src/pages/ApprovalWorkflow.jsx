import React, { useState, useEffect } from 'react';

function ApprovalWorkflow() {
  const [pending, setPending] = useState([]);
  const [remarks, setRemarks] = useState({});

  const currentUser = JSON.parse(localStorage.getItem('vb_user'))?.fullname || 'Manager';

  useEffect(() => {
    fetchApprovals();
  }, []);

  const fetchApprovals = () => {
    fetch('http://localhost:8000/api/approvals/pending')
      .then(res => res.json())
      .then(data => setPending(data));
  };

  const handleAction = (quote, action) => {
    fetch('http://localhost:8000/api/approvals/process', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        quote_id: quote._id,
        rfq_id: quote.rfq_id,
        action: action,
        remarks: remarks[quote._id] || '',
        manager: currentUser
      })
    }).then(res => {
      if (res.ok) {
        alert(`Quotation ${action === 'approve' ? 'Approved' : 'Rejected'}!`);
        fetchApprovals();
        if (action === 'approve') window.location.href = '/purchase-order';
      }
    });
  };

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Approval Workflow (Manager)</h1>
      
      <div className="card">
        <h3>Pending Manager Review</h3>
        <div style={{ display: 'grid', gap: '20px', marginTop: '15px' }}>
          {pending.length === 0 && <p>No quotations awaiting approval.</p>}
          
          {pending.map(q => (
            <div key={q._id} style={{ border: '1px solid #bdc3c7', borderRadius: '8px', padding: '15px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ margin: 0 }}>RFQ: {q.rfq_title}</h4>
                  <p style={{ margin: '5px 0 0 0', color: '#7f8c8d' }}>Selected Vendor: {q.vendor_name} (${q.unit_price})</p>
                </div>
                <span style={{ background: '#f39c12', color: 'white', padding: '5px 10px', borderRadius: '15px', fontSize: '12px' }}>Review Required</span>
              </div>
              
              <div style={{ marginTop: '15px' }}>
                <label>Approval Remarks</label>
                <textarea 
                  rows="2" 
                  placeholder="Enter remarks..." 
                  onChange={(e) => setRemarks({...remarks, [q._id]: e.target.value})}
                ></textarea>
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                <button onClick={() => handleAction(q, 'approve')} style={{ background: '#2ecc71', width: '150px' }}>Approve &amp; PO</button>
                <button onClick={() => handleAction(q, 'reject')} style={{ background: '#e74c3c', width: '150px' }}>Reject</button>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}

export default ApprovalWorkflow;