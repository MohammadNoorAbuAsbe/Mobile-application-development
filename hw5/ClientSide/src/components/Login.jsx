import React, { useState } from 'react';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch('http://localhost:5245/api/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      const data = await response.json();
      onLogin(data.token);
    } catch (err) {
      setError('Login failed. Please check your credentials.');
      console.error('Login error:', err);
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', maxWidth: '300px', margin: '0 auto' }}>
      <h3>Lego Login</h3>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input  
          type="text" 
          placeholder="User"  
          value={username} 
          onChange={e => setUsername(e.target.value)}
          style={{ width: '100%', marginBottom: '10px', padding: '5px' }}
        /> 
        <br /> 
        <input  
          type="password" 
          placeholder="Pass"  
          value={password} 
          onChange={e => setPassword(e.target.value)}
          style={{ width: '100%', marginBottom: '10px', padding: '5px' }}
        /> 
        <br /> 
        <button type="submit" style={{ width: '100%', padding: '8px' }}>Login</button>
      </form>
      <p style={{ fontSize: '12px', marginTop: '10px', color: '#666' }}>
        Default: User: "admin", Pass: "1234"
      </p>
    </div>
  );
}
