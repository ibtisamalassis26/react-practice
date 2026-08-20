export default function BusCard({ id, routeNumber, destination, eta, status, onDelete }) {
  return (
    <div style={{
      border: '1px solid #444',
      borderRadius: '8px',
      padding: '14px',
      marginBottom: '12px',
      backgroundColor: status === 'On Time' ? '#1c2d27' : status === 'Arrived' ? '#1c2837' : '#3d2020',
      color: '#ffffff',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div>
        <h3 style={{ margin: '0 0 6px 0', color: '#61dafb' }}>
          Route {routeNumber} ➔ {destination}
        </h3>
        <p style={{ margin: '3px 0', fontSize: '14px' }}>
          <strong>ETA:</strong> {isNaN(eta) ? 0 : eta} mins
        </p>
        <p style={{ margin: '3px 0', fontSize: '14px' }}>
          <strong>Status:</strong>{' '}
          <span style={{ color: status === 'On Time' ? '#4caf50' : status === 'Arrived' ? '#2196f3' : '#f44336' }}>
            {status || 'On Time'}
          </span>
        </p>
      </div>

      {onDelete && (
        <button 
          onClick={() => onDelete(id)}
          style={{
            padding: '6px 12px',
            backgroundColor: '#cc3333',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Remove
        </button>
      )}
    </div>
  );
}