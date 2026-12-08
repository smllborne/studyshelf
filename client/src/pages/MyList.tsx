import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { api } from '../api';

type Resource = { id: number; title: string; url: string; topic: string };
type Saved = { resourceId: number; isRead: boolean; resource: Resource };

export default function MyList() {
  const [saved, setSaved] = useState<Saved[]>([]);
  const [suggested, setSuggested] = useState<Resource[]>([]);
  const [error, setError] = useState('');
  const loggedIn = Boolean(localStorage.getItem('token'));

  const load = useCallback(async () => {
    try {
      setSaved(await api<Saved[]>('/reading-list'));
      setSuggested(await api<Resource[]>('/resources/recommended'));
    } catch (e) {
      setError((e as Error).message);
    }
  }, []);

  useEffect(() => {
    if (loggedIn) load();
  }, [loggedIn, load]);

  async function change(path: string, options: RequestInit) {
    try {
      await api(path, options);
      await load();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  if (!loggedIn) return <Navigate to="/login" />;

  return (
    <main>
      <Link to="/">← Browse</Link>
      <h1>My reading list</h1>
      {error && <p role="alert">{error}</p>}
      {saved.length === 0 && <p>Nothing saved yet.</p>}

      <ul>
        {saved.map((s) => (
          <li key={s.resourceId}>
            <a href={s.resource.url} target="_blank" rel="noreferrer">
              {s.resource.title}
            </a>
            <button
              onClick={() =>
                change(`/reading-list/${s.resourceId}`, {
                  method: 'PATCH',
                  body: JSON.stringify({ isRead: !s.isRead }),
                })
              }
            >
              {s.isRead ? 'Read ✓' : 'Mark as read'}
            </button>
            <button
              onClick={() =>
                change(`/reading-list/${s.resourceId}`, { method: 'DELETE' })
              }
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <h2>Recommended for you</h2>
      {suggested.length === 0 && <p>Save a few resources to get suggestions.</p>}
      <ul>
        {suggested.map((r) => (
          <li key={r.id}>
            <a href={r.url} target="_blank" rel="noreferrer">{r.title}</a>
            <small> {r.topic}</small>
            <button
              onClick={() => change(`/reading-list/${r.id}`, { method: 'POST' })}
            >
              Save
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}