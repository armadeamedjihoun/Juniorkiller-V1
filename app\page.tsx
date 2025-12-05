export default function Home() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(to bottom right, #9333ea, #3b82f6)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '1rem',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{ 
        background: 'white', 
        borderRadius: '12px', 
        padding: '2rem', 
        maxWidth: '400px', 
        width: '100%', 
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
      }}>
        <h1 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '0.5rem', color: '#1f2937' }}>
          JuniorKiller
        </h1>
        <p style={{ textAlign: 'center', marginBottom: '1rem', color: '#6b7280', fontSize: '1.1rem' }}>
          30 min de consulting IA & croissance<br />
          <strong style={{ color: '#10b981', fontSize: '1.5rem' }}>97 €</strong>
        </p>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input 
            type="email" 
            placeholder="votre@email.com" 
            required 
            style={{ 
              padding: '0.75rem', 
              border: '1px solid #d1d5db', 
              borderRadius: '6px', 
              fontSize: '1rem' 
            }} 
          />
          <button 
            type="submit" 
            style={{ 
              padding: '1rem', 
              background: '#3b82f6', 
              color: 'white', 
              border: 'none', 
              borderRadius: '6px', 
              fontSize: '1.1rem', 
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
            onClick={(e) => {
              e.preventDefault();
              alert('Paiement simulé ! Redirection vers Stripe Checkout... (test mode). RDV confirmé par email.');
            }}
          >
            Payer & réserver mon créneau
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.875rem', color: '#9ca3af' }}>
          Paiement sécurisé via Stripe<br />
          Carte test : 4242 4242 4242 4242
        </p>
      </div>
    </div>
  );
}
