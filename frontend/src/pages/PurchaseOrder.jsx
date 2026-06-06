import React, { useState, useEffect, useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function PurchaseOrder() {
  const [pos, setPos] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const docRef = useRef();

  useEffect(() => {
    fetchDocs();
  }, []);

  const fetchDocs = () => {
    fetch('http://localhost:8000/api/pos')
      .then(res => res.json())
      .then(data => setPos(data));
    
    fetch('http://localhost:8000/api/invoices')
      .then(res => res.json())
      .then(data => setInvoices(data));
  };

  const generatePDF = () => {
    if (!selectedDoc) return;
    const input = docRef.current;
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF();
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${selectedDoc.po_number || selectedDoc.invoice_number}.pdf`);
    });
  };

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Generated POs &amp; Invoices</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '20px' }}>
        {/* Left Column: Lists */}
        <div>
          <div className="card">
            <h3>Purchase Orders (From Database)</h3>
            <div style={{ maxHeight: '300px', overflowY: 'auto', marginTop: '10px' }}>
              {pos.length === 0 && <p>No POs generated yet.</p>}
              {pos.map(p => (
                <div 
                  key={p._id} 
                  onClick={() => setSelectedDoc(p)}
                  style={{ 
                    padding: '10px', borderBottom: '1px solid #eee', cursor: 'pointer',
                    background: selectedDoc?.po_number === p.po_number ? '#e8f6f3' : 'white'
                  }}
                >
                  <strong>{p.po_number}</strong> - {p.vendor_name}
                  <p style={{ fontSize: '12px', color: '#7f8c8d' }}>{p.rfq_title}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3>Invoices (From Database)</h3>
            <div style={{ maxHeight: '300px', overflowY: 'auto', marginTop: '10px' }}>
              {invoices.length === 0 && <p>No invoices generated yet.</p>}
              {invoices.map(i => (
                <div 
                  key={i._id}
                  onClick={() => setSelectedDoc(i)}
                  style={{ 
                    padding: '10px', borderBottom: '1px solid #eee', cursor: 'pointer',
                    background: selectedDoc?.invoice_number === i.invoice_number ? '#fdf2e9' : 'white'
                  }}
                >
                  <strong>{i.invoice_number}</strong> - {i.vendor_name}
                  <p style={{ fontSize: '12px', color: '#7f8c8d' }}>Amt: ${i.grand_total}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Document Preview */}
        <div>
          {selectedDoc ? (
            <div>
              <div className="card" ref={docRef} style={{ padding: '30px', background: 'white', minHeight: '600px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #2c3e50', paddingBottom: '15px' }}>
                  <div>
                    <h2 style={{ color: '#2c3e50', margin: 0 }}>{selectedDoc.po_number ? 'PURCHASE ORDER' : 'INVOICE'}</h2>
                    <p style={{ color: '#7f8c8d' }}>VendorBridge ERP Solutions</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <h4># {selectedDoc.po_number || selectedDoc.invoice_number}</h4>
                    <p>Date: {new Date(selectedDoc.date).toLocaleDateString()}</p>
                  </div>
                </div>

                <div style={{ marginTop: '20px' }}>
                  <h5 style={{ color: '#7f8c8d', textTransform: 'uppercase', marginBottom: '5px' }}>Vendor</h5>
                  <p><strong>{selectedDoc.vendor_name}</strong></p>
                  {selectedDoc.invoice_number && <p>Ref PO: {selectedDoc.po_number}</p>}
                </div>

                <table style={{ width: '100%', marginTop: '30px', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ background: '#2c3e50', color: 'white' }}>
                      <th style={{ padding: '10px', textAlign: 'left' }}>Description</th>
                      <th style={{ padding: '10px', textAlign: 'right' }}>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ padding: '10px' }}>{selectedDoc.rfq_title || 'Procurement Services'}</td>
                      <td style={{ padding: '10px', textAlign: 'right' }}>${selectedDoc.total_amount || selectedDoc.subtotal}</td>
                    </tr>
                  </tbody>
                </table>

                <div style={{ marginTop: '30px', textAlign: 'right', borderTop: '2px solid #eee', paddingTop: '10px' }}>
                  {selectedDoc.grand_total ? (
                    <>
                      <p>Subtotal: ${selectedDoc.subtotal}</p>
                      <p>Tax (18%): ${selectedDoc.tax}</p>
                      <h3 style={{ color: '#2c3e50' }}>Grand Total: ${selectedDoc.grand_total}</h3>
                    </>
                  ) : (
                    <h3 style={{ color: '#2c3e50' }}>Total: ${selectedDoc.total_amount}</h3>
                  )}
                </div>

                <div style={{ marginTop: '50px', fontSize: '11px', color: '#95a5a6' }}>
                  <p>Certified Document | {selectedDoc.status}</p>
                </div>
              </div>
              
              <div style={{ marginTop: '20px' }}>
                <button onClick={generatePDF} style={{ background: '#e74c3c' }}>📥 Download as PDF</button>
              </div>
            </div>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: '100px 0', color: '#7f8c8d' }}>
              Select a PO or Invoice from the left to preview and download.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PurchaseOrder;