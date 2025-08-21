'use client';
import { useEffect, useState } from 'react';
import { formatPrice } from '../lib/format';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('all');

  useEffect(() => {
    fetch('/api/products').then(r => r.json()).then(d => setProducts(d.products));
  }, []);

  const filtered = category === 'all' ? products : products.filter(p => (p.category || '').toLowerCase().includes(category.toLowerCase()));

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const idx = cart.findIndex(i => i.productId === product.id);
    if (idx >= 0) {
      cart[idx].quantity += 1;
    } else {
      cart.push({ productId: product.id, name: product.name, priceCents: product.priceCents, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Zum Warenkorb hinzugefügt.');
  };

  return (
    <div className="stack">
      <div className="banner">
        <div className="h1">Dursti · Wasser, einfach geliefert.</div>
        <div className="small">Schnelle Lieferung in Ihrer Stadt · Barzahlung bei Lieferung oder Online-Zahlung.</div>
      </div>

      <div className="row">
        <button className={`btn light`} onClick={() => setCategory('Still')}>Still</button>
        <button className={`btn light`} onClick={() => setCategory('Sprudelnd')}>Sprudelnd</button>
        <button className={`btn light`} onClick={() => setCategory('Geschmack')}>Mit Geschmack</button>
        <button className={`btn light`} onClick={() => setCategory('all')}>Alle</button>
      </div>

      <div className="h2">Beliebte Produkte</div>
      <div className="grid">
        {filtered.map(p => (
          <div key={p.id} className="card">
            {p.imageUrl && <img src={p.imageUrl} alt={p.name} />}
            <div className="h3" style={{fontWeight:800, marginTop:8}}>{p.name}</div>
            <div className="small">{p.description}</div>
            <div className="flex">
              <div className="price">{formatPrice(p.priceCents)}</div>
              <button className="btn" onClick={()=>addToCart(p)}>+ In den Warenkorb</button>
            </div>
            {p.subAvailable && <div className="small" style={{marginTop:8}}><span className="badge">Abonnement verfügbar</span></div>}
          </div>
        ))}
      </div>
    </div>
  );
}
