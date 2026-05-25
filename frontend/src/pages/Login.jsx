import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('buyer');
  const [mode, setMode] = useState('login');
  const [message, setMessage] = useState('');

  async function submit(e) {
    e.preventDefault();
    setMessage('');

    const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';

    const body = mode === 'login'
      ? { email, password }
      : { email, password, role };

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    const data = await res.json();
    if (!res.ok) {
      setMessage(data.message || 'Request failed');
      return;
    }

    // demo: just show token
    setMessage(`Success! Token: ${data.token.slice(0, 18)}...`);
  }

  return (
    <div className="wrap">
      <div className="panel">
        <div className="head">
          <button className="back" onClick={() => navigate('/')}>← Home</button>
          <h2>{mode === 'login' ? 'Login' : 'Register'}</h2>
        </div>

        <div className="toggle">
          <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Login</button>
          <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Register</button>
        </div>

        <form onSubmit={submit}>
          <label>Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />

          <label>Password</label>
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required minLength={6} />

          {mode === 'register' && (
            <>
              <label>Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="buyer">buyer</option>
                <option value="seller">seller</option>
                <option value="agent">agent</option>
                <option value="admin">admin</option>
              </select>
            </>
          )}

          <button type="submit">{mode === 'login' ? 'Login' : 'Create account'}</button>
          {message && <div className="msg">{message}</div>}
        </form>
      </div>
      <style>{css}</style>
    </div>
  );
}

const css = `
  body { margin:0; font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial; background:#f6f7fb; }
  .wrap { min-height: 100vh; display:flex; align-items:center; justify-content:center; padding: 18px; }
  .panel { width: 420px; background:white; border:1px solid #eef0f6; border-radius: 16px; padding: 16px; box-shadow: 0 3px 20px rgba(0,0,0,0.04); }
  .head { display:flex; align-items:center; gap: 12px; margin-bottom: 10px; }
  .back { border: 1px solid #e5e7eb; background:white; padding: 8px 12px; border-radius: 10px; cursor:pointer; }
  h2 { margin: 0; font-size: 18px; }
  label { display:block; font-weight: 800; margin: 10px 0 6px; color:#374151; }
  input, select { width:100%; padding: 12px; border-radius: 12px; border:1px solid #e5e7eb; outline:none; }
  button { margin-top: 14px; width:100%; padding: 12px; border:0; border-radius: 12px; background:#4f46e5; color:white; font-weight: 900; cursor:pointer; }
  .toggle { display:flex; gap: 10px; margin: 10px 0 8px; }
  .toggle button { margin: 0; background:#f3f4f6; color:#111827; }
  .toggle button.active { background:#4f46e5; color:white; }
  .msg { margin-top: 12px; color:#4b5563; font-size: 13px; }
`;

