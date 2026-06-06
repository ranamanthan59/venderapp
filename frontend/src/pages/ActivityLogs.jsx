import React, { useState, useEffect } from 'react';

function ActivityLogs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8000/api/logs')
      .then(res => res.json())
      .then(data => setLogs(data));
  }, []);

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Activity Logs &amp; Notifications</h1>
      
      <div className="card">
        <h3>System Audit Trail (Live from MongoDB)</h3>
        <p style={{ color: '#7f8c8d', marginBottom: '15px' }}>Complete tracking of all procurement actions.</p>
        
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #ecf0f1' }}>
              <th style={{ padding: '10px' }}>Timestamp</th>
              <th style={{ padding: '10px' }}>User</th>
              <th style={{ padding: '10px' }}>Action</th>
              <th style={{ padding: '10px' }}>Details</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(log => (
              <tr key={log._id} style={{ borderBottom: '1px solid #ecf0f1' }}>
                <td style={{ padding: '10px' }}>{new Date(log.timestamp).toLocaleString()}</td>
                <td style={{ padding: '10px' }}>{log.user}</td>
                <td style={{ padding: '10px' }}>
                  <span style={{ 
                    color: log.action.includes('Approved') ? '#2ecc71' : (log.action.includes('Created') ? '#3498db' : '#f39c12'), 
                    fontWeight: 'bold' 
                  }}>
                    {log.action}
                  </span>
                </td>
                <td style={{ padding: '10px' }}>{log.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ActivityLogs;