import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function AddResource() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', url: '', topic: '', description: '',
  });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (!localStorage.getItem('token')) return <Navigate to="/login" />;

  function update(field: keyof typeof form, value: string) {
    setForm({ ...form, [field]: value });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await api('/resources', { method: 'POST', body: JSON.stringify(form) });
      navigate('/');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <h1>Share a resource</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="Title" value={form.title}
          onChange={(e) => update('title', e.target.value)} required />
        <input type="url" placeholder="https://..." value={form.url}
          onChange={(e) => update('url', e.target.value)} required />
        <input placeholder="Topic, e.g. backend" value={form.topic}
          onChange={(e) => update('topic', e.target.value)} required />
        <textarea placeholder="Why did it help you?" rows={4} value={form.description}
          onChange={(e) => update('description', e.target.value)} required />
        <button disabled={busy}>{busy ? 'Saving…' : 'Add to shelf'}</button>
      </form>
      {error && <p role="alert">{error}</p>}
    </main>
  );
}