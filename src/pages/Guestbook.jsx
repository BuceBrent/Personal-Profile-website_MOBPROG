import React, { useState, useCallback } from 'react';
import GuestbookForm from '../components/GuestbookForm';
import useDocumentTitle from '../hooks/useDocumentTitle';

const formatDate = new Intl.DateTimeFormat('en-PH', { dateStyle: 'medium', timeStyle: 'short' });

const Guestbook = () => {
  useDocumentTitle('Guestbook');
  const [entries, setEntries] = useState([]); // not saved: entries reset when the page reloads
  const addEntry = useCallback((entry) => setEntries((prev) => [entry, ...prev]), []);

  return (
    <main className="container">
      <h1>Guestbook</h1>
      <p>Leave a comment and rate the website. Entries are not saved and clear when the page reloads.</p>
      <GuestbookForm onAdd={addEntry} />
      <h2>Entries ({entries.length})</h2>
      {entries.length === 0 ? (
        <p className="muted">No entries yet. Sign the guestbook above.</p>
      ) : (
        <ul className="entries">
          {entries.map((e) => (
            <li key={e.id}>
              <strong>{e.name}</strong>{e.student ? ' (APC student)' : ''}, {e.visitor}
              <p className="muted">Rated: {e.rating}. {formatDate.format(e.date)}</p>
              <p>{e.message}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
};

export default Guestbook;
