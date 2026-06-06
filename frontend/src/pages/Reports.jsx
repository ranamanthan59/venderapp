import React, { useState, useEffect, useRef } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function Reports() {
  const [data, setData] = useState({ monthly_spend: [], vendor_performance: [] });
  const [loading, setLoading] = useState(true);
  const reportRef = useRef();

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  useEffect(() => {
    fetch('http://localhost:8000/api/reports/analytics')
      .then(res => res.json())
      .then(resData => {
        setData(resData);
        setLoading(false);
      });
  }, []);

  const exportPDF = () => {
    const input = reportRef.current;
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save("Procurement_Report.pdf");
    });
  };

  if (loading) return <div className="card">Loading Analytics...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Reports &amp; Analytics</h1>
        <button onClick={exportPDF} style={{ background: '#e74c3c', width: '200px' }}>Download Full Report PDF</button>
      </div>

      <div ref={reportRef} style={{ background: '#ecf0f1', padding: '10px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          
          {/* Spend Chart */}
          <div className="card" style={{ height: '400px' }}>
            <h3>Monthly Procurement Spend ($)</h3>
            <p style={{ fontSize: '12px', color: '#7f8c8d', marginBottom: '20px' }}>Total spending aggregated from all approved Purchase Orders.</p>
            <ResponsiveContainer width="100%" height="70%">
              <BarChart data={data.monthly_spend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="amount" fill="#3498db" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Vendor Performance Chart */}
          <div className="card" style={{ height: '400px' }}>
            <h3>Vendor Performance (PO Volume)</h3>
            <p style={{ fontSize: '12px', color: '#7f8c8d', marginBottom: '10px' }}>Distribution of orders across vendors.</p>
            <ResponsiveContainer width="100%" height="80%">
              <PieChart>
                <Pie
                  data={data.vendor_performance}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="pos"
                >
                  {data.vendor_performance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Summary Table */}
          <div className="card" style={{ gridColumn: 'span 2' }}>
            <h3>Spend Summary Table</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
              <thead>
                <tr style={{ background: '#2c3e50', color: 'white' }}>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Month</th>
                  <th style={{ padding: '10px', textAlign: 'right' }}>Total Spend</th>
                </tr>
              </thead>
              <tbody>
                {data.monthly_spend.length === 0 && <tr><td colSpan="2" style={{textAlign:'center', padding:'20px'}}>No data available yet. Approve some POs to see analytics.</td></tr>}
                {data.monthly_spend.map((item, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '10px' }}>{item.name}</td>
                    <td style={{ padding: '10px', textAlign: 'right' }}>${item.amount.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Reports;