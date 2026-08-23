import React, { useState } from 'react';

function AddBusForm({ onBusAdded }) {
  const [routeNumber, setRouteNumber] = useState('');
  const [destination, setDestination] = useState('');
  const [eta, setEta] = useState('');
  const [status, setStatus] = useState('On Time');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!routeNumber.trim()) newErrors.routeNumber = 'Required';
    if (!destination.trim()) newErrors.destination = 'Required';
    if (!eta || isNaN(eta) || parseInt(eta, 10) <= 0) newErrors.eta = 'Must be > 0';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);

    try {
      await onBusAdded({
        routeNumber,
        destination,
        eta: parseInt(eta, 10),
        status,
      });
      setRouteNumber('');
      setDestination('');
      setEta('');
      setStatus('On Time');
      setErrors({});
    } catch (err) {
      setErrors({ api: err.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.formContainer}>
      <h3 style={styles.formTitle}>➕ Add New Bus Route</h3>
      {errors.api && <p style={styles.errorText}>{errors.api}</p>}

      <div style={styles.row}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Route #</label>
          <input
            type="text"
            value={routeNumber}
            onChange={(e) => setRouteNumber(e.target.value)}
            placeholder="e.g. 101"
            style={styles.input}
          />
          {errors.routeNumber && <span style={styles.errorText}>{errors.routeNumber}</span>}
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Destination</label>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g. Downtown"
            style={styles.input}
          />
          {errors.destination && <span style={styles.errorText}>{errors.destination}</span>}
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>ETA (mins)</label>
          <input
            type="number"
            value={eta}
            onChange={(e) => setEta(e.target.value)}
            placeholder="e.g. 10"
            style={styles.input}
          />
          {errors.eta && <span style={styles.errorText}>{errors.eta}</span>}
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)} style={styles.input}>
            <option value="On Time">On Time</option>
            <option value="Delayed">Delayed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <button type="submit" disabled={isSubmitting} style={styles.btnPrimary}>
        {isSubmitting ? 'Adding...' : 'Add Route'}
      </button>
    </form>
  );
}

const styles = {
  formContainer: { backgroundColor: '#1e293b', padding: '1.5rem', borderRadius: '12px', border: '1px solid #334155', marginBottom: '1.5rem' },
  formTitle: { margin: '0 0 1rem', fontSize: '1.1rem', color: '#f8fafc' },
  row: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1rem' },
  inputGroup: { display: 'flex', flexDirection: 'column' },
  label: { fontSize: '0.8rem', color: '#94a3b8', marginBottom: '4px' },
  input: { padding: '8px 12px', borderRadius: '6px', border: '1px solid #334155', backgroundColor: '#0f172a', color: '#fff', fontSize: '0.9rem' },
  btnPrimary: { backgroundColor: '#2563eb', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '6px', fontWeight: 600, cursor: 'pointer' },
  errorText: { color: '#f87171', fontSize: '0.75rem', marginTop: '4px' }
};

export default AddBusForm;