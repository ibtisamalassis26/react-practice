import { useState } from 'react';

export default function AddBusForm({ onAddBus }) {
  const [routeNumber, setRouteNumber] = useState('');
  const [destination, setDestination] = useState('');
  const [eta, setEta] = useState('');
  const [status, setStatus] = useState('On Time');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!routeNumber || !destination || !eta) return;

    onAddBus({
      id: Date.now(),
      routeNumber,
      destination,
      eta: parseInt(eta, 10),
      status
    });

    setRouteNumber('');
    setDestination('');
    setEta('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '24px', padding: '16px', border: '1px solid #444', borderRadius: '8px', backgroundColor: '#181818' }}>
      <h3 style={{ marginTop: 0, color: '#fff' }}>Add New Bus Route</h3>
      <input 
        type="text" 
        placeholder="Route Number (e.g. 101)" 
        value={routeNumber} 
        onChange={(e) => setRouteNumber(e.target.value)}
        style={{ width: '100%', padding: '8px', marginBottom: '8px', boxSizing: 'border-box' }}
      />
      <input 
        type="text" 
        placeholder="Destination (e.g. Downtown Central Terminal)" 
        value={destination} 
        onChange={(e) => setDestination(e.target.value)}
        style={{ width: '100%', padding: '8px', marginBottom: '8px', boxSizing: 'border-box' }}
      />
      <input 
        type="number" 
        placeholder="ETA in minutes" 
        value={eta} 
        onChange={(e) => setEta(e.target.value)}
        style={{ width: '100%', padding: '8px', marginBottom: '8px', boxSizing: 'border-box' }}
      />
      <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: '100%', padding: '8px', marginBottom: '12px' }}>
        <option value="On Time">On Time</option>
        <option value="Delayed">Delayed</option>
      </select>
      <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#0088cc', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
        Add Bus Route
      </button>
    </form>
  );
}