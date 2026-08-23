import React, { useState, useEffect } from 'react';
import { getBuses, createBus, updateBus, deleteBus } from './services/api';
import Header from './components/Header';
import AddBusForm from './components/AddBusForm';
import ItemList from './components/ItemList';

function App() {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchBuses = async (query = '') => {
    setLoading(true);
    setError(null);
    try {
      const data = await getBuses(query);
      setBuses(data);
    } catch (err) {
      setError('Unable to reach backend API. Ensure FastAPI server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBuses();
  }, []);

  const handleBusAdded = async (newBusData) => {
    const createdBus = await createBus(newBusData);
    setBuses((prev) => [...prev, createdBus]);
  };

  const handleStatusToggle = async (bus) => {
    const newStatus = bus.status === 'On Time' ? 'Delayed' : 'On Time';
    const updatedPayload = { ...bus, status: newStatus };

    try {
      const updated = await updateBus(bus.id, updatedPayload);
      setBuses((prev) => prev.map((item) => (item.id === bus.id ? updated : item)));
    } catch (err) {
      alert('Failed to update bus status.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Delete route #${id}?`)) return;
    try {
      await deleteBus(id);
      setBuses((prev) => prev.filter((bus) => bus.id !== id));
    } catch (err) {
      alert('Failed to delete bus route.');
    }
  };

  return (
    <div style={styles.page}>
      <Header activeCount={buses.length} />

      <div style={styles.container}>
        <AddBusForm onBusAdded={handleBusAdded} />

        <div style={styles.searchContainer}>
          <input
            type="text"
            placeholder="🔍 Search route number or destination..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              fetchBuses(e.target.value);
            }}
            style={styles.searchInput}
          />
        </div>

        {loading && <div style={styles.infoBox}>⏳ Loading active schedules...</div>}
        {error && <div style={styles.errorBox}>⚠️ {error}</div>}

        {!loading && !error && buses.length === 0 && (
          <div style={styles.infoBox}>No routes matched your query.</div>
        )}

        {!loading && !error && buses.length > 0 && (
          <ItemList
            buses={buses}
            onToggleStatus={handleStatusToggle}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', backgroundColor: '#0f172a', fontFamily: 'Inter, system-ui, sans-serif' },
  container: { maxWidth: '1000px', margin: '2rem auto', padding: '0 1rem' },
  searchContainer: { marginBottom: '1.5rem' },
  searchInput: { width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#1e293b', color: '#fff', fontSize: '0.95rem', boxSizing: 'border-box' },
  infoBox: { padding: '1.5rem', textAlign: 'center', backgroundColor: '#1e293b', borderRadius: '8px', color: '#94a3b8' },
  errorBox: { padding: '1rem', backgroundColor: '#450a0a', color: '#fca5a5', borderRadius: '8px', border: '1px solid #7f1d1d' },
};

export default App;