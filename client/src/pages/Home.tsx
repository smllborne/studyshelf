import { useEffect, useState } from 'react';
import { api } from '../api';

type Resource = { id: number; title: string };

export default function App() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api<Resource[]>('/resources')
      .then(setResources)
      .catch((e: Error) => setError(e.message));
  }, []);

  return (
    <main>
      <h1>StudyShelf</h1>
      {error && <p>{error}</p>}
      <ul>
        {resources.map((r) => (
          <li key={r.id}>{r.title}</li>
        ))}
      </ul>
    </main>
  );
}