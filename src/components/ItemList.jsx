import React from 'react';
import ItemCard from './ItemCard';

function ItemList({ buses, onToggleStatus, onDelete }) {
  return (
    <div style={styles.tableCard}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Route</th>
            <th style={styles.th}>Destination</th>
            <th style={styles.th}>ETA</th>
            <th style={styles.th}>Status</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {buses.map((bus) => (
            <ItemCard
              key={bus.id}
              bus={bus}
              onToggleStatus={onToggleStatus}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  tableCard: { backgroundColor: '#1e293b', borderRadius: '12px', border: '1px solid #334155', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
  th: { padding: '14px 18px', backgroundColor: '#0f172a', color: '#94a3b8', fontSize: '0.8rem', textTransform: 'uppercase' },
};

export default ItemList;