import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const isRegister = mode === 'register';

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (isRegister) {
        await api('/auth/register', {
          method: 'POST',
          body: JSON.stringify({ name, email, password }),
        });
      }
      const { accessToken } = await api<{ accessToken: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      localStorage.setItem('token', accessToken);
      navigate('/');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <h1>{isRegister ? 'Create account' : 'Log in'}</h1>
      <form onSubmit={handleSubmit}>
        {isRegister && (
          <input placeholder="Name" value={name}
            onChange={(e) => setName(e.target.value)} required />
        )}
        <input type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)} required minLength={8} />
        <button disabled={busy}>{busy ? 'Please wait…' : 'Continue'}</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <Link to={isRegister ? '/login' : '/register'}>
        {isRegister ? 'I have an account' : 'Create an account'}
      </Link>
    </main>
  );
}