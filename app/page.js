export default function Home() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f4', fontFamily: 'system-ui, sans-serif' }}>
      
      {/* Barre de navigation */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '20px 40px', alignItems: 'center' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>🛡️ TifliSafe</h1>
        <a href="/activer" style={{ backgroundColor: '#1c1917', color: 'white', padding: '10px 20px', borderRadius: '10px', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold' }}>
          Espace parent
        </a>
      </nav>

      {/* Section principale (Hero) */}
      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '60px 20px', textAlign: 'center' }}>
        <p style={{ color: '#2563eb', fontWeight: 'bold', fontSize: '14px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '15px' }}>
          Protection enfant sans abonnement
        </p>
        <h2 style={{ fontSize: '48px', fontWeight: '900', color: '#1c1917', lineHeight: '1.1', marginBottom: '20px' }}>
          Un badge. Un scan.<br />
          <span style={{ color: '#2563eb' }}>Les parents prévenus en 3 secondes.</span>
        </h2>
        <p style={{ fontSize: '18px', color: '#57534e', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px auto' }}>
          Si votre enfant s'égare dans un lieu bondé, n'importe qui peut scanner son badge et vous joindre instantanément — sans installer d'application.
        </p>

        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '20px' }}>
          <a href="/acheter" style={{ backgroundColor: '#2563eb', color: 'white', padding: '16px 32px', borderRadius: '16px', textDecoration: 'none', fontSize: '18px', fontWeight: 'bold' }}>
            Commander un badge — 1 500 DA
          </a>
        </div>

        <p style={{ color: '#16a34a', fontWeight: 'bold', fontSize: '14px' }}>
          ✓ Aucun abonnement · ✓ Aucune carte enregistrée · ✓ Paiement unique
        </p>

        {/* Les 3 avantages */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '60px', textAlign: 'left' }}>
          
          <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #e5e5e5' }}>
            <p style={{ fontSize: '30px', margin: '0 0 10px 0' }}>📱</p>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>Zéro friction</h3>
            <p style={{ margin: 0, color: '#57534e', fontSize: '14px' }}>Le sauveteur n'installe rien. Il scanne le badge, il appelle.</p>
          </div>

          <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #e5e5e5' }}>
            <p style={{ fontSize: '30px', margin: '0 0 10px 0' }}>🔒</p>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>Vie privée</h3>
            <p style={{ margin: 0, color: '#57534e', fontSize: '14px' }}>Aucune photo, aucun tracking continu. Badge révocable.</p>
          </div>

          <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #e5e5e5' }}>
            <p style={{ fontSize: '30px', margin: '0 0 10px 0' }}>⚡</p>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>3 secondes</h3>
            <p style={{ margin: 0, color: '#57534e', fontSize: '14px' }}>Appel natif direct et position GPS en un seul tap.</p>
          </div>

        </div>
      </main>
    </div>
  );
}
