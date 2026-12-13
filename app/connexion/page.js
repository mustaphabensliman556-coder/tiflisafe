'use client';

import { useState } from 'react';
import { createBrowserClient } from '@supabase/ssr';

export default function Connexion() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const { error } = await supabase.auth.signInWithOtp({
      email: email,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    });

    if (error) {
      setMessage('Erreur : ' + error.message);
    } else {
      setMessage('✅ Lien envoyé ! Vérifiez votre boîte mail.');
      setEmail('');
    }
    setLoading(false);
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f5f5f4', fontFamily: 'system-ui, sans-serif', padding: '20px' }}>
      <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '20px', maxWidth: '400px', width: '100%', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
        
        <h1 style={{ textAlign: 'center', fontSize: '28px', fontWeight: 'bold', margin: '0 0 10px 0' }}>🛡️ TifliSafe</h1>
        <p style={{ textAlign: 'center', color: '#57534e', marginBottom: '30px' }}>Espace parent</p>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input
            type="email"
            required
            placeholder="vous@exemple.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: '15px', borderRadius: '10px', border: '1px solid #d6d3d1', fontSize: '16px' }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{ padding: '15px', borderRadius: '10px', backgroundColor: '#1c1917', color: 'white', border: 'none', fontSize: '16px', fontWeight: 'bold', cursor: loading ? 'not-allowed' : 'pointer' }}
          >
            {loading ? 'Envoi...' : 'Recevoir un lien de connexion'}
          </button>
        </form>

        {message && (
          <p style={{ textAlign: 'center', marginTop: '20px', color: message.includes('✅') ? '#16a34a' : '#dc2626', fontSize: '14px' }}>
            {message}
          </p>
        )}

        <p style={{ textAlign: 'center', color: '#a8a29e', fontSize: '12px', marginTop: '30px' }}>
          Pas de mot de passe. Un lien magique vous sera envoyé.
        </p>
      </div>
    </div>
  );
}
