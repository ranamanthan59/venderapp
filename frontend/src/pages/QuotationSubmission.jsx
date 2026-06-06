import React from 'react';

function QuotationSubmission() {
  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Vendor Portal: Submit Quotation</h1>
      
      <div className="card" style={{ background: '#f8f9fa' }}>
        <h3>RFQ Details: Bulk Laptops for Q3</h3>
        <p><strong>Quantity:</strong> 50 Units</p>
        <p><strong>Deadline:</strong> Oct 15, 2026</p>
        <p><strong>Specs attached:</strong> <a href="#">specifications.pdf</a></p>
      </div>

      <div className="card">
        <h3>Your Quotation</h3>
        <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px' }}>
          <div>
            <label>Unit Price ($)</label>
            <input type="number" placeholder="0.00" required />
          </div>
          
          <div>
            <label>Total Price ($)</label>
            <input type="number" placeholder="0.00" disabled style={{ background: '#ecf0f1' }} />
          </div>
          
          <div>
            <label>Delivery Timeline (Days)</label>
            <input type="number" placeholder="e.g. 15" required />
          </div>
          
          <div>
            <label>Warranty Period (Months)</label>
            <input type="number" placeholder="e.g. 12" />
          </div>

          <div style={{ gridColumn: 'span 2' }}>
            <label>Notes / Comments</label>
            <textarea rows="4" placeholder="Additional terms, tax details, etc."></textarea>
          </div>

          <div style={{ gridColumn: 'span 2' }}>
            <label>Upload Official Quote (PDF)</label>
            <input type="file" accept=".pdf" />
          </div>

          <div style={{ gridColumn: 'span 2', display: 'flex', gap: '10px' }}>
            <button type="button" style={{ width: '150px', background: '#95a5a6' }}>Save Draft</button>
            <button type="submit" style={{ width: '200px', background: '#2ecc71' }}>Submit Quotation</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default QuotationSubmission;