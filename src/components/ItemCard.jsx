import React, { useState, useEffect } from 'react';

function ItemCard({ bus, onToggleStatus, onDelete }) {
  const [eta, setEta] = useState(bus.eta);

  // Re-sync local state if backend data updates
  useEffect(() => {
    setEta(bus.eta);
  }, [bus.eta]);

  // Dynamic countdown timer
  useEffect(() => {
    if (eta <= 0 || bus.status === 'Cancelled') return;

    const timer = setInterval(() => {
      setEta((prevEta) => (prevEta > 0 ? prevEta - 1 : 0));
    }, 60000); // 60,000ms = 1 minute (Change to 3000 for a 3-second demo)

    return () => clearInterval(timer);
  }, [eta, bus.status]);

  return (
    <tr style={styles.tr}>
      <td style={styles.td}>
        <span style={styles.routeTag}>#{bus.routeNumber}</span>
      </td>
      <td style={styles.tdBold}>{bus.destination}</td>
      <td style={styles.td}>
        <span
          style={{
            fontWeight: 'bold',
            color: eta === 0 ? '#EF4444' : '#60a5fa',
          }}
        >
          {eta > 0 ? `⏳ ${eta} mins` : '🚍 Arrived'}
        </span>
      </td>
      <td style={styles.td}>
        <span
          style={{
            ...styles.badge,
            backgroundColor: bus.status === 'On Time' ? '#10B98115' : '#EF444415',
            color: bus.status === 'On Time' ? '#10B981' : '#EF4444',
            border: `1px solid ${bus.status === 'On Time' ? '#10B98140' : '#EF444440'}`,
          }}
        >
          ● {bus.status}
        </span>
      </td>
      <td style={styles.td}>
        <button onClick={() => onToggleStatus(bus)} style={styles.btnSecondary}>
          Toggle Status
        </button>
        <button onClick={() => onDelete(bus.id)} style={styles.btnDanger}>
          Delete
        </button>
      </td>
    </tr>
  );
}

const styles = {
  tr: { borderBottom: '1px solid #334155' },
  td: { padding: '14px 18px', fontSize: '0.9rem', color: '#f8fafc' },
  tdBold: { padding: '14px 18px', fontSize: '0.95rem', fontWeight: 600, color: '#f8fafc' },
  routeTag: { backgroundColor: '#3b82f620', color: '#60a5fa', padding: '4px 8px', borderRadius: '6px', fontWeight: 'bold' },
  badge: { padding: '4px 10px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 600 },
  btnSecondary: { backgroundColor: '#334155', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', marginRight: '8px' },
  btnDanger: { backgroundColor: '#ef444420', color: '#f87171', border: '1px solid #ef444440', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' },
};

export default ItemCard;