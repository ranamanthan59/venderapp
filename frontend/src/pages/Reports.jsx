import React from 'react';

function Reports() {
  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Reports &amp; Analytics</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div className="card">
          <h3>Generate Custom Report</h3>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '15px' }}>
            <div>
              <label>Report Type</label>
              <select>
                <option>Vendor Performance Analysis</option>
                <option>Procurement Spend Report</option>
                <option>Cost Savings Analysis</option>
                <option>Monthly Invoice Summary</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <div style={{ flex: 1 }}>
                <label>Date From</label>
                <input type="date" />
              </div>
              <div style={{ flex: 1 }}>
                <label>Date To</label>
                <input type="date" />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="button" style={{ background: '#e74c3c' }}>Export PDF</button>
              <button type="button" style={{ background: '#27ae60' }}>Export Excel</button>
            </div>
          </form>
        </div>

        <div className="card">
          <h3>Monthly Procurement Spend</h3>
          <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '20px 0', borderBottom: '1px solid #ccc' }}>
            {/* Simple CSS Bar Chart representation */}
            <div style={{ width: '40px', background: '#3498db', height: '40%', position: 'relative' }}><span style={{position:'absolute', top:'-25px', left:'-5px', fontSize:'12px'}}>$12k</span></div>
            <div style={{ width: '40px', background: '#3498db', height: '60%', position: 'relative' }}><span style={{position:'absolute', top:'-25px', left:'-5px', fontSize:'12px'}}>$18k</span></div>
            <div style={{ width: '40px', background: '#3498db', height: '50%', position: 'relative' }}><span style={{position:'absolute', top:'-25px', left:'-5px', fontSize:'12px'}}>$15k</span></div>
            <div style={{ width: '40px', background: '#3498db', height: '90%', position: 'relative' }}><span style={{position:'absolute', top:'-25px', left:'-5px', fontSize:'12px'}}>$27k</span></div>
            <div style={{ width: '40px', background: '#2ecc71', height: '100%', position: 'relative' }}><span style={{position:'absolute', top:'-25px', left:'-5px', fontSize:'12px'}}>$30k</span></div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '14px', color: '#7f8c8d' }}>
            <span>May</span>
            <span>Jun</span>
            <span>Jul</span>
            <span>Aug</span>
            <span>Sep</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;