export default function Header({ title = "🚌 Bus Route & Schedule Portal", totalRoutes = 0 }) {
  return (
    <header style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      padding: '24px 16px',
      marginBottom: '24px',
      borderRadius: '12px',
      background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #db2777 100%)',
      boxShadow: '0 4px 15px rgba(124, 58, 237, 0.3)'
    }}>
      <h1 style={{
        margin: 0,
        fontSize: '1.8rem',
        color: '#ffffff',
        fontWeight: '800',
        textAlign: 'center',
        lineHeight: '1.2'
      }}>
        {title}
      </h1>

      {totalRoutes > 0 && (
        <span style={{
          display: 'inline-block',
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          color: '#ffffff',
          fontSize: '0.85rem',
          padding: '4px 14px',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          fontWeight: '600'
        }}>
          {totalRoutes} {totalRoutes === 1 ? 'Active Route' : 'Active Routes'}
        </span>
      )}
    </header>
  );
}