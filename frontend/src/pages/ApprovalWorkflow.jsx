import React from 'react';

function ApprovalWorkflow() {
  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Approval Workflow</h1>
      
      <div className="card">
        <h3>Pending Approvals</h3>
        <div style={{ display: 'grid', gap: '20px', marginTop: '15px' }}>
          
          <div style={{ border: '1px solid #bdc3c7', borderRadius: '8px', padding: '15px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ margin: 0 }}>RFQ: Bulk Laptops for Q3</h4>
                <p style={{ margin: '5px 0 0 0', color: '#7f8c8d' }}>Requested by: John Doe (Procurement)</p>
                <p style={{ margin: '5px 0 0 0', color: '#7f8c8d' }}>Selected Vendor: Global Supplies Inc ($44,500.00)</p>
              </div>
              <span style={{ background: '#f39c12', color: 'white', padding: '5px 10px', borderRadius: '15px', fontSize: '12px' }}>Manager Review</span>
            </div>
            
            <div style={{ marginTop: '15px', background: '#ecf0f1', padding: '10px', borderRadius: '4px' }}>
              <strong>Procurement Officer Remarks:</strong> Selected Global Supplies due to fastest delivery and superior warranty terms, despite slightly higher cost.
            </div>

            <div style={{ marginTop: '15px' }}>
              <label>Your Remarks (Manager)</label>
              <textarea rows="3" placeholder="Enter approval/rejection remarks here..."></textarea>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
              <button style={{ background: '#2ecc71', width: '150px' }}>Approve</button>
              <button style={{ background: '#e74c3c', width: '150px' }}>Reject</button>
              <button style={{ background: '#f1c40f', color: '#333', width: '150px' }}>Return for Edit</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ApprovalWorkflow;