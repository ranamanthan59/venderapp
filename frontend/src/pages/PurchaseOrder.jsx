import React, { useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function PurchaseOrder() {
  const poRef = useRef();

  const generatePDF = () => {
    const input = poRef.current;
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF();
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save("PurchaseOrder_VB.pdf");
    });
  };

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Purchase Orders &amp; Invoices</h1>
      
      {/* This div is what will be captured in the PDF */}
      <div className="card" ref={poRef} style={{ padding: '40px', background: 'white' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #34495e', paddingBottom: '20px' }}>
          <div>
            <h2 style={{ color: '#2c3e50', margin: 0 }}>PURCHASE ORDER</h2>
            <p style={{ color: '#7f8c8d' }}>VendorBridge ERP Solutions</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <h4>PO #: PO-2026-1045</h4>
            <p>Date: {new Date().toLocaleDateString()}</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginTop: '30px' }}>
          <div>
            <h5 style={{ color: '#7f8c8d', textTransform: 'uppercase' }}>Vendor</h5>
            <p><strong>Global Supplies Inc</strong><br/>123 Industrial Area<br/>contact@globalsupplies.com</p>
          </div>
          <div>
            <h5 style={{ color: '#7f8c8d', textTransform: 'uppercase' }}>Ship To</h5>
            <p><strong>Main Warehouse</strong><br/>456 Tech Park<br/>logistics@vendorbridge.com</p>
          </div>
        </div>

        <table style={{ width: '100%', marginTop: '40px', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#34495e', color: 'white' }}>
              <th style={{ padding: '10px', textAlign: 'left' }}>Description</th>
              <th style={{ padding: '10px', textAlign: 'center' }}>Qty</th>
              <th style={{ padding: '10px', textAlign: 'right' }}>Unit Price</th>
              <th style={{ padding: '10px', textAlign: 'right' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '10px' }}>High Performance Laptops (Q3 Refresh)</td>
              <td style={{ padding: '10px', textAlign: 'center' }}>50</td>
              <td style={{ padding: '10px', textAlign: 'right' }}>$890.00</td>
              <td style={{ padding: '10px', textAlign: 'right' }}>$44,500.00</td>
            </tr>
          </tbody>
        </table>

        <div style={{ marginTop: '30px', textAlign: 'right' }}>
          <p>Subtotal: $44,500.00</p>
          <p>Tax (18%): $8,010.00</p>
          <h3 style={{ color: '#2c3e50' }}>Total: $52,510.00</h3>
        </div>

        <div style={{ marginTop: '50px', fontSize: '12px', color: '#95a5a6', borderTop: '1px solid #eee', paddingTop: '10px' }}>
          <p>Note: This is a computer-generated document. No signature required.</p>
        </div>
      </div>

      <div style={{ marginTop: '20px', display: 'flex', gap: '15px' }}>
        <button onClick={generatePDF} style={{ background: '#e74c3c', width: '250px' }}>📥 Download Official PO (PDF)</button>
        <button style={{ background: '#2ecc71', width: '250px' }}>📧 Email PO to Vendor</button>
      </div>
    </div>
  );
}

export default PurchaseOrder;