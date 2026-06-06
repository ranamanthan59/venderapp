import React, { useState } from 'react';

function Login({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    password: '',
    role: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = isLogin ? '/api/login' : '/api/signup';
    const payload = isLogin 
      ? { email: formData.email, password: formData.password }
      : formData;

    try {
      const response = await fetch(`http://localhost:8000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (response.ok) {
        if (isLogin) {
          onLogin(data.user);
        } else {
          alert('Account created! Please login.');
          setIsLogin(true);
        }
      } else {
        setError(data.detail || 'Something went wrong');
      }
    } catch (err) {
      setError('Connection failed. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#2c3e50' }}>
      <div className="card" style={{ width: '400px' }}>
        <h2 style={{ textAlign: 'center' }}>{isLogin ? 'VendorBridge Login' : 'VendorBridge Signup'}</h2>
        
        {error && <div style={{ background: '#fadbd8', color: '#c0392b', padding: '10px', borderRadius: '4px', margin: '10px 0', fontSize: '14px' }}>{error}</div>}
        
        <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
          {!isLogin && (
            <input 
              type="text" 
              name="fullname" 
              placeholder="Full Name" 
              required 
              onChange={handleChange}
            />
          )}
          <input 
            type="email" 
            name="email" 
            placeholder="Email Address" 
            required 
            onChange={handleChange}
          />
          <input 
            type="password" 
            name="password" 
            placeholder="Password" 
            required 
            onChange={handleChange}
          />
          {!isLogin && (
            <select name="role" required onChange={handleChange}>
              <option value="">Select Role</option>
              <option value="vendor">Vendor</option>
              <option value="procurement">Procurement Officer</option>
              <option value="manager">Manager / Approver</option>
            </select>
          )}
          <button type="submit" disabled={loading} style={{ marginTop: '15px' }}>
            {loading ? 'Processing...' : (isLogin ? 'Login' : 'Sign Up')}
          </button>
        </form>
        
        <div style={{ marginTop: '15px', textAlign: 'center' }}>
          <button 
            type="button" 
            style={{ background: 'transparent', color: '#3498db', padding: 0, width: 'auto', border: 'none' }}
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? 'Need an account? Sign up' : 'Already have an account? Login'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;