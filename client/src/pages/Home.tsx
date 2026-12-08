import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';

type Resource = {
  id: number;
  title: string;
  url: string;
  topic: string;
  description: string;
  author: { name: string };
};

export default function Home() {
  const navigate = useNavigate();
  const [resources, setResources] = useState<Resource[]>([]);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');
  const loggedIn = Boolean(localStorage.getItem('token'));

  useEffect(() => {
    api<Resource[]>(`/resources?search=${encodeURIComponent(search)}`)
      .then(setResources)
      .catch((e: Error) => setMessage(e.message));
  }, [search]);

  async function save(id: number) {
    if (!loggedIn) return navigate('/login');
    try {
      await api(`/reading-list/${id}`, { method: 'POST' });
      setMessage('Saved to your reading list');
    } catch (e) {
      setMessage((e as Error).message);
    }
  }

  function logout() {
    localStorage.removeItem('token');
    navigate('/login');
  }

  return (
    <main>
      <h1>StudyShelf</h1>
      <nav>
        {loggedIn ? (
          <button onClick={logout}>Log out</button>
        ) : (
          <Link to="/login">Log in</Link>
        )}
      </nav>

      <input
        placeholder="Search by title"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {message && <p role="status">{message}</p>}
      {resources.length === 0 && <p>No resources found.</p>}

      <ul>
        {resources.map((r) => (
          <li key={r.id}>
            <a href={r.url} target="_blank" rel="noreferrer">{r.title}</a>
            <p>{r.description}</p>
            <small>{r.topic} · shared by {r.author.name}</small>
            <button onClick={() => save(r.id)}>Save</button>
          </li>
        ))}
      </ul>
    </main>
  );
}