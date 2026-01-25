import React, { useState, useEffect } from 'react';

export default function LegoList({ token }) {
  const [legoSets, setLegoSets] = useState([]);
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [error, setError] = useState('');

  // Load data when component mounts
  useEffect(() => {
    fetchLegoSets();
  }, [token]);

  const fetchLegoSets = async () => {
    try {
      const response = await fetch('http://localhost:5245/api/lego', {
        method: 'GET',
        headers: {
          'Authorization': 'Bearer ' + token,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch lego sets');
      }

      const data = await response.json();
      setLegoSets(data);
    } catch (err) {
      setError('Failed to load lego sets');
      console.error('Fetch error:', err);
    }
  };

  const handleAdd = async () => {
    if (!newName || !newPrice) {
      setError('Please fill in both name and price');
      return;
    }

    try {
      const response = await fetch('http://localhost:5245/api/lego', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token,
        },
        body: JSON.stringify({
          name: newName,
          price: parseFloat(newPrice),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to add lego set');
      }

      const newSet = await response.json();
      // Update the local state without refreshing the whole page
      setLegoSets([...legoSets, newSet]);
      setNewName('');
      setNewPrice('');
      setError('');
    } catch (err) {
      setError('Failed to add lego set');
      console.error('Add error:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:5245/api/lego/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': 'Bearer ' + token,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to delete lego set');
      }

      // Update the local state by filtering out the deleted item
      setLegoSets(legoSets.filter(set => set.id !== id));
      setError('');
    } catch (err) {
      setError('Failed to delete lego set');
      console.error('Delete error:', err);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h3>My Collection</h3>
      
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <div style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ddd' }}>
        <h4>Add New Lego Set</h4>
        <input 
          placeholder="Name" 
          value={newName} 
          onChange={e => setNewName(e.target.value)}
          style={{ padding: '5px', marginRight: '10px', width: '200px' }}
        /> 
        <input 
          placeholder="Price" 
          type="number" 
          value={newPrice} 
          onChange={e => setNewPrice(e.target.value)}
          style={{ padding: '5px', marginRight: '10px', width: '100px' }}
        /> 
        <button onClick={handleAdd} style={{ padding: '5px 15px' }}>Add Set</button>
      </div>

      <div>
        <h4>Your Lego Sets ({legoSets.length})</h4>
        {legoSets.length === 0 ? (
          <p>No lego sets yet. Add your first one!</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {legoSets.map(set => (
              <li 
                key={set.id}
                style={{
                  padding: '10px',
                  marginBottom: '5px',
                  border: '1px solid #eee',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span>
                  <strong>{set.name}</strong> - ${set.price}
                </span>
                <button 
                  onClick={() => handleDelete(set.id)} 
                  style={{
                    marginLeft: '10px', 
                    color: 'red',
                    padding: '5px 10px',
                    cursor: 'pointer'
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
