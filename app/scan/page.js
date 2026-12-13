export default function Scan() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f4', fontFamily: 'system-ui, sans-serif', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '50px', paddingLeft: '20px', paddingRight: '20px' }}>
      
      <div style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}>
        
        <div style={{ width: '80px', height: '80px', backgroundColor: '#dbeafe', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto', fontSize: '40px' }}>
          🧒
        </div>
        
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', margin: '0 0 10px 0', color: '#1c1917' }}>
          Lina
        </h1>
        <p style={{ color: '#57534e', margin: '0 0 30px 0' }}>
          ≈ 4 ans
        </p>

        <p style={{ color: '#57534e', margin: '0 0 30px 0', lineHeight: '1.5' }}>
          Cet enfant a été trouvé. Merci de contacter un proche en utilisant les boutons ci-dessous.
        </p>

        {/* Bouton Appel */}
        <a href="tel:+213555123456" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', width: '100%', backgroundColor: '#dc2626', color: 'white', padding: '20px', borderRadius: '16px', textDecoration: 'none', fontSize: '20px', fontWeight: 'bold', marginBottom: '15px', boxShadow: '0 4px 6px rgba(220, 38, 38, 0.2)' }}>
          📞 Appeler Maman
        </a>
        <p style={{ color: '#a8a29e', fontSize: '12px', marginBottom: '30px' }}>
          +213 5•• •• •• 42
        </p>

        {/* Bouton GPS */}
        <button style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', width: '100%', backgroundColor: '#2563eb', color: 'white', padding: '20px', borderRadius: '16px', border: 'none', fontSize: '20px', fontWeight: 'bold', marginBottom: '30px', cursor: 'pointer', boxShadow: '0 4px 6px rgba(37, 99, 235, 0.2)' }}>
          📍 Partager ma position
        </button>

        <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: '20px', color: '#a8a29e', fontSize: '12px' }}>
          🛡️ Aucune photo · Aucune donnée visible
        </div>

      </div>
    </div>
  );
}
