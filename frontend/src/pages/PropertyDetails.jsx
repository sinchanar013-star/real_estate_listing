import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);

  useEffect(() => {
    let ignore = false;
    async function run() {
      const res = await fetch(`/api/properties/${id}`);
      const data = await res.json();
      if (!ignore) setProperty(data.property);
    }
    run();
    return () => {
      ignore = true;
    };
  }, [id]);

  if (!property) {
    return (
      <div className="wrap">
        <button className="back" onClick={() => navigate('/')}>← Back</button>
        <div className="loading">Loading...</div>
        <style>{css}</style>
      </div>
    );
  }

  return (
    <div className="wrap">
      <header className="top">
        <button className="back" onClick={() => navigate('/')}>← Back</button>
        <div className="title">{property.title}</div>
      </header>

      <div className="content">
        <div className="gallery">
          {property.images?.length ? (
            property.images.map((img) => (
              <img key={img} src={img} alt={property.title} />
            ))
          ) : (
            <div className="imgPlaceholder">No Images</div>
          )}
        </div>

        <div className="details">
          <div className="price">${property.price?.toLocaleString?.() ?? property.price}</div>
          <div className="addr">{property.address?.street ? property.address.street + ', ' : ''}{property.address?.city ? property.address.city + ', ' : ''}{property.address?.state}</div>
          <div className="sectionTitle">About</div>
          <div className="desc">{property.description}</div>

          <div className="facts">
            <div><b>Type:</b> {property.propertyType}</div>
            <div><b>Beds:</b> {property.bedrooms}</div>
            <div><b>Baths:</b> {property.bathrooms}</div>
            <div><b>Area:</b> {property.areaSqFt} sqft</div>
          </div>

          <div className="sectionTitle">Contact</div>
          <form
            className="contact"
            onSubmit={async (e) => {
              e.preventDefault();
              const formEl = e.currentTarget;
              const fd = new FormData(formEl);

              const payload = {
                name: fd.get('name') || formEl.elements.name?.value,
                email: fd.get('email') || formEl.elements.email?.value,
                message: fd.get('message') || formEl.elements.message?.value,
                propertyId: id
              };

              const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
              });

              // Lightweight UI: reuse hint area.
              const hintEl = formEl.querySelector('.hint');
              if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                if (hintEl) hintEl.textContent = data.message || 'Failed to send message.';
                return;
              }

              const data = await res.json();
              if (hintEl) hintEl.textContent = `Sent! Reference: ${data.id.slice(0, 8)}...`;
              formEl.reset();
            }}
          >
            <input name="name" placeholder="Your name" required />
            <input name="email" placeholder="Email" type="email" required />
            <textarea name="message" placeholder="Message" rows={4} required />
            <button type="submit">Send</button>
            <div className="hint">We’ll store your message (demo). No email sending in this template.</div>
          </form>

        </div>
      </div>

      <style>{css}</style>
    </div>
  );
}

const css = `
  body { margin:0; font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial; background:#f6f7fb; }
  .wrap { min-height: 100vh; }
  .top { position: sticky; top:0; background:white; display:flex; align-items:center; gap:12px; padding:14px 18px; box-shadow: 0 1px 10px rgba(0,0,0,0.06); z-index: 10; }
  .back { border: 1px solid #e5e7eb; background:white; padding: 8px 12px; border-radius: 10px; cursor:pointer; }
  .title { font-weight: 800; }
  .content { display:grid; grid-template-columns: 1.2fr 0.8fr; gap: 14px; padding: 18px; max-width: 1100px; margin: 0 auto; }
  .gallery { background:white; border:1px solid #eef0f6; border-radius: 16px; overflow:hidden; padding: 10px; }
  .gallery img { width: 100%; border-radius: 12px; margin-bottom: 10px; max-height: 280px; object-fit: cover; display:block; }
  .imgPlaceholder { height: 280px; display:flex; align-items:center; justify-content:center; color:#6b7280; font-weight:700; }
  .details { background:white; border:1px solid #eef0f6; border-radius: 16px; padding: 16px; }
  .price { font-size: 26px; font-weight: 900; margin-bottom: 8px; }
  .addr { color:#6b7280; margin-bottom: 14px; }
  .sectionTitle { font-weight: 900; margin: 14px 0 8px; }
  .desc { color:#374151; line-height: 1.55; }
  .facts { display:grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px; color:#374151; }
  .contact input, .contact textarea { width:100%; margin-bottom: 10px; padding: 12px; border-radius: 12px; border:1px solid #e5e7eb; outline:none; }
  .contact button { padding: 12px; width:100%; border-radius: 12px; border: 0; background: #4f46e5; color:white; font-weight: 800; cursor:pointer; }
  .hint { color:#6b7280; font-size: 12px; margin-top: 8px; }

  @media (max-width: 900px) { .content { grid-template-columns: 1fr; } }
`;

