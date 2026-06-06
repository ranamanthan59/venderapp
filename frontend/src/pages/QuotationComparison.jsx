import React, { useState, useEffect } from 'react';
import { Star, Award, TrendingDown, Clock } from 'lucide-react';

function QuotationComparison() {
  const [rfqs, setRfqs] = useState([]);
  const [selectedRfq, setSelectedRfq] = useState('');
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8000/api/rfqs')
      .then(res => res.json())
      .then(data => setRfqs(data));
  }, []);

  const handleCompare = (rfqId) => {
    setSelectedRfq(rfqId);
    // In real app, fetch quotes for this RFQ
    // Mocking smart scores for the hackathon demo
    setQuotes([
      { id: '1', vendor: 'TechCorp Solutions', price: 850, delivery: 15, rating: 4.5, score: 88 },
      { id: '2', vendor: 'Global Supplies Inc', price: 890, delivery: 10, rating: 4.8, score: 92 },
      { id: '3', vendor: 'Office Space Ltd', price: 920, delivery: 20, rating: 4.0, score: 75 },
    ]);
  };

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Smart Quotation Comparison</h1>
      
      <div className="card">
        <label>Select RFQ to Compare</label>
        <select onChange={(e) => handleCompare(e.target.value)} style={{ marginTop: '10px' }}>
          <option value="">-- Choose an RFQ --</option>
          {rfqs.map(r => <option key={r._id} value={r._id}>{r.title}</option>)}
        </select>
      </div>

      {selectedRfq && (
        <div className="card" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #ecf0f1', background: '#ecf0f1' }}>
                <th style={{ padding: '15px' }}>Vendor &amp; Smart Score</th>
                <th style={{ padding: '15px' }}>Unit Price</th>
                <th style={{ padding: '15px' }}>Delivery</th>
                <th style={{ padding: '15px' }}>Rating</th>
                <th style={{ padding: '15px' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {quotes.map(q => (
                <tr key={q.id} style={{ borderBottom: '1px solid #ecf0f1', background: q.score > 90 ? '#f0fff4' : 'white' }}>
                  <td style={{ padding: '15px' }}>
                    <div style={{ fontWeight: 'bold' }}>{q.vendor}</div>
                    <div style={{ marginTop: '5px' }}>
                      <span style={{ 
                        background: q.score > 85 ? '#2ecc71' : '#f1c40f', 
                        color: 'white', padding: '2px 8px', borderRadius: '10px', fontSize: '12px' 
                      }}>
                        Smart Score: {q.score}%
                      </span>
                      {q.score > 90 && <span style={{ marginLeft: '10px', color: '#27ae60', fontSize: '12px' }}><Award size={14} /> Recommended</span>}
                    </div>
                  </td>
                  <td style={{ padding: '15px' }}>
                    ${q.price}
                    {q.price === Math.min(...quotes.map(o => o.price)) && <div style={{ color: '#27ae60', fontSize: '11px' }}><TrendingDown size={12} /> Lowest Price</div>}
                  </td>
                  <td style={{ padding: '15px' }}>
                    {q.delivery} Days
                    {q.delivery === Math.min(...quotes.map(o => o.delivery)) && <div style={{ color: '#27ae60', fontSize: '11px' }}><Clock size={12} /> Fastest</div>}
                  </td>
                  <td style={{ padding: '15px' }}>⭐ {q.rating}/5</td>
                  <td style={{ padding: '15px' }}>
                    <button style={{ 
                      width: 'auto', padding: '8px 15px', 
                      background: q.score > 90 ? '#2ecc71' : '#3498db' 
                    }}>
                      Select Vendor
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default QuotationComparison;