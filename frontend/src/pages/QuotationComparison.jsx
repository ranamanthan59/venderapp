import React, { useState, useEffect } from 'react';
import { Star, Award, TrendingDown, Clock, CheckSquare, Square } from 'lucide-react';

function QuotationComparison() {
  const [rfqs, setRfqs] = useState([]);
  const [selectedRfq, setSelectedRfq] = useState('');
  const [quotes, setQuotes] = useState([]);
  const [selectedQuoteIds, setSelectedQuoteIds] = useState([]);
  const [loading, setLoading] = useState(false);

  const currentUser = JSON.parse(localStorage.getItem('vb_user'))?.fullname || 'System';

  useEffect(() => {
    fetch('http://localhost:8000/api/rfqs')
      .then(res => res.json())
      .then(data => setRfqs(data));
  }, []);

  const handleCompare = (rfqId) => {
    setSelectedRfq(rfqId);
    setSelectedQuoteIds([]);
    setLoading(true);
    fetch(`http://localhost:8000/api/quotations/${rfqId}`)
      .then(res => res.json())
      .then(data => {
        const processed = data.map(q => ({ ...q, score: 85 + Math.floor(Math.random() * 10) }));
        setQuotes(processed);
        setLoading(false);
      });
  };

  const toggleSelect = (qid) => {
    if (selectedQuoteIds.includes(qid)) {
      setSelectedQuoteIds(selectedQuoteIds.filter(id => id !== qid));
    } else {
      setSelectedQuoteIds([...selectedQuoteIds, qid]);
    }
  };

  const handleBulkSubmit = () => {
    if (selectedQuoteIds.length === 0) return alert('Please select at least one vendor.');
    
    if (!window.confirm(`Send ${selectedQuoteIds.length} vendors for Approval?`)) return;

    fetch('http://localhost:8000/api/quotes/bulk-select', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        quote_ids: selectedQuoteIds,
        rfq_id: selectedRfq,
        user: currentUser
      })
    }).then(res => {
      if (res.ok) {
        alert('Bulk Selection Successful! Sent for Manager Approval.');
        window.location.href = '/approvals';
      }
    });
  };

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Multi-Vendor Quotation Selection</h1>
      
      <div className="card">
        <label>Select RFQ to Compare</label>
        <select onChange={(e) => handleCompare(e.target.value)} style={{ marginTop: '10px' }} value={selectedRfq}>
          <option value="">-- Choose an RFQ --</option>
          {rfqs.map(r => <option key={r._id} value={r._id}>{r.title}</option>)}
        </select>
      </div>

      {selectedRfq && quotes.length > 0 && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h3>Comparison Matrix</h3>
            <button 
              onClick={handleBulkSubmit}
              disabled={selectedQuoteIds.length === 0}
              style={{ width: '250px', background: selectedQuoteIds.length > 0 ? '#2ecc71' : '#bdc3c7' }}
            >
              🚀 Send {selectedQuoteIds.length} Vendors for Approval
            </button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #ecf0f1', background: '#ecf0f1' }}>
                  <th style={{ padding: '15px' }}>Select</th>
                  <th style={{ padding: '15px' }}>Vendor &amp; Smart Score</th>
                  <th style={{ padding: '15px' }}>Unit Price</th>
                  <th style={{ padding: '15px' }}>Delivery</th>
                  <th style={{ padding: '15px' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {quotes.map(q => (
                  <tr key={q._id} style={{ borderBottom: '1px solid #ecf0f1', background: selectedQuoteIds.includes(q._id) ? '#e8f8f5' : 'white' }}>
                    <td style={{ padding: '15px', cursor: 'pointer' }} onClick={() => q.status !== 'Selected' && toggleSelect(q._id)}>
                      {q.status === 'Selected' ? <CheckSquare color="#2ecc71" /> : (selectedQuoteIds.includes(q._id) ? <CheckSquare color="#3498db" /> : <Square color="#ccc" />)}
                    </td>
                    <td style={{ padding: '15px' }}>
                      <div style={{ fontWeight: 'bold' }}>{q.vendor_name}</div>
                      <div style={{ marginTop: '5px' }}>
                        <span style={{ background: q.score > 85 ? '#2ecc71' : '#f1c40f', color: 'white', padding: '2px 8px', borderRadius: '10px', fontSize: '11px' }}>
                          Score: {q.score}%
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: '15px' }}>${q.unit_price}</td>
                    <td style={{ padding: '15px' }}>{q.delivery_days} Days</td>
                    <td style={{ padding: '15px' }}>
                      <span style={{ fontSize: '12px', color: q.status === 'Selected' ? '#27ae60' : '#7f8c8d' }}>
                        {q.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default QuotationComparison;