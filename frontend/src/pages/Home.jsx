import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function PropertyCard({ property, onOpen }) {
  return (
    <div className="card" role="button" tabIndex={0} onClick={onOpen}>
      <div className="thumb">
        {property.images?.[0] ? (
          <img src={property.images[0]} alt={property.title} />
        ) : (
          <div className="thumbPlaceholder">No Image</div>
        )}
      </div>
      <div className="cardBody">
        <h3 className="title">{property.title}</h3>
        <div className="meta">{property.address?.city ? property.address.city + ', ' : ''}{property.address?.state || ''}</div>
        <div className="price">${property.price?.toLocaleString?.() ?? property.price}</div>
      </div>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [city, setCity] = useState('');
  const [type, setType] = useState('');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const params = useMemo(() => {
    const p = new URLSearchParams();
    if (q) p.set('q', q);
    if (city) p.set('city', city);
    if (type) p.set('type', type);
    return p.toString();
  }, [q, city, type]);

  useEffect(() => {
    let ignore = false;
    async function run() {
      setLoading(true);
      try {
        const res = await fetch(`/api/properties?${params}`);
        const data = await res.json();
        if (!ignore) setItems(data.items || []);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    run();
    return () => {
      ignore = true;
    };
  }, [params]);

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand" onClick={() => navigate('/')}>RealEstateListing</div>
        <div className="actions">
          <button className="linkBtn" onClick={() => navigate('/login')}>Login</button>
        </div>
      </header>

      <section className="hero">
        <h1>Find your next home</h1>
        <div className="filters">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by title, description, city..." />
          <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" />
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">All Types</option>
            <option value="house">House</option>
            <option value="apartment">Apartment</option>
            <option value="villa">Villa</option>
            <option value="condo">Condo</option>
            <option value="land">Land</option>
            <option value="other">Other</option>
          </select>
        </div>
      </section>

      <section className="gridSection">
        {loading ? <div className="loading">Loading...</div> : (
          <div className="grid">
            {items.map((p) => (
              <PropertyCard key={p._id} property={p} onOpen={() => navigate(`/properties/${p._id}`)} />
            ))}
          </div>
        )}
        {!loading && items.length === 0 && <div className="empty">No properties found</div>}
      </section>

      <style>{css}</style>
    </div>
  );
}

const css = `
  body { margin: 0; font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial; background: #f6f7fb; }
  .page { min-height: 100vh; }
  .topbar { position: sticky; top: 0; background: white; display: flex; justify-content: space-between; padding: 14px 18px; box-shadow: 0 1px 10px rgba(0,0,0,0.06); z-index: 10; }
  .brand { font-weight: 800; cursor: pointer; }
  .linkBtn { border: 1px solid #e5e7eb; background: white; padding: 8px 12px; border-radius: 10px; cursor: pointer; }
  .hero { padding: 24px 18px 12px; max-width: 1100px; margin: 0 auto; }
  h1 { margin: 8px 0 18px; }
  .filters { display: grid; grid-template-columns: 1.5fr 1fr 0.9fr; gap: 10px; }
  input, select { padding: 12px; border-radius: 12px; border: 1px solid #e5e7eb; outline: none; }
  .gridSection { padding: 10px 18px 30px; max-width: 1100px; margin: 0 auto; }
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
  .card { background: white; border: 1px solid #eef0f6; border-radius: 16px; overflow: hidden; cursor: pointer; box-shadow: 0 3px 20px rgba(0,0,0,0.04); }
  .thumb { height: 160px; background: #f2f4ff; display: flex; align-items: center; justify-content: center; }
  .thumb img { width: 100%; height: 100%; object-fit: cover; }
  .thumbPlaceholder { color: #6b7280; font-weight: 600; }
  .cardBody { padding: 14px; }
  .title { margin: 0 0 8px; font-size: 16px; }
  .meta { color: #6b7280; margin-bottom: 10px; font-size: 13px; }
  .price { font-weight: 800; font-size: 18px; }
  .loading { padding: 20px; text-align: center; color: #6b7280; }
  .empty { padding: 24px; text-align: center; color: #6b7280; }

  @media (max-width: 900px) { .grid { grid-template-columns: repeat(2, 1fr); } .filters { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 560px) { .grid { grid-template-columns: 1fr; } .filters { grid-template-columns: 1fr; } }
`;

