import { useEffect, useState } from 'react';
import './App.css';

const STORAGE_KEY = 'react-notes-app-notes';

const createId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const starterNotes = [
  {
    id: createId(),
    title: 'Welcome',
    content: 'This is your first note. Add a new note or edit this one anytime.',
    createdAt: new Date().toISOString(),
  },
];

function App() {
  const [notes, setNotes] = useState(() => {
    if (typeof window === 'undefined') {
      return starterNotes;
    }

    try {
      const savedNotes = window.localStorage.getItem(STORAGE_KEY);
      if (!savedNotes) {
        return starterNotes;
      }

      const parsed = JSON.parse(savedNotes);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : starterNotes;
    } catch (error) {
      return starterNotes;
    }
  });

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    }
  }, [notes]);

  const resetForm = () => {
    setTitle('');
    setContent('');
    setEditingId(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle || !trimmedContent) {
      return;
    }

    if (editingId) {
      setNotes((currentNotes) =>
        currentNotes.map((note) =>
          note.id === editingId
            ? {
                ...note,
                title: trimmedTitle,
                content: trimmedContent,
                updatedAt: new Date().toISOString(),
              }
            : note,
        ),
      );
    } else {
      const newNote = {
        id: createId(),
        title: trimmedTitle,
        content: trimmedContent,
        createdAt: new Date().toISOString(),
      };

      setNotes((currentNotes) => [newNote, ...currentNotes]);
    }

    resetForm();
  };

  const handleEdit = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditingId(note.id);
  };

  const handleDelete = (id) => {
    setNotes((currentNotes) => currentNotes.filter((note) => note.id !== id));

    if (editingId === id) {
      resetForm();
    }
  };

  return (
    <div className="app-shell">
      <aside className="panel">
        <div className="panel-header">
          <span className="eyebrow">Workspace</span>
          <h1>React Notes App</h1>
        </div>

        <form className="note-form" onSubmit={handleSubmit}>
          <div className="field-group">
            <label htmlFor="note-title">Note title</label>
            <input
              id="note-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Trip ideas"
            />
          </div>

          <div className="field-group">
            <label htmlFor="note-content">Note content</label>
            <textarea
              id="note-content"
              rows="5"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              placeholder="Write your note here..."
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="primary-button">
              {editingId ? 'Save Note' : 'Add Note'}
            </button>
            {editingId ? (
              <button type="button" className="secondary-button" onClick={resetForm}>
                Cancel
              </button>
            ) : null}
          </div>
        </form>
      </aside>

      <main className="notes-panel">
        <div className="notes-header">
          <h2>Your notes</h2>
          <span>{notes.length} saved</span>
        </div>

        {notes.length === 0 ? (
          <div className="empty-state">
            <p>No notes yet.</p>
            <span>Create your first note to get started.</span>
          </div>
        ) : (
          <div className="note-list">
            {notes.map((note) => (
              <article key={note.id} className="note-card">
                <div className="note-topline">
                  <h3>{note.title}</h3>
                  <div className="card-actions">
                    <button type="button" onClick={() => handleEdit(note)}>
                      Edit
                    </button>
                    <button type="button" className="danger-button" onClick={() => handleDelete(note.id)}>
                      Delete
                    </button>
                  </div>
                </div>

                <p>{note.content}</p>
                <small>
                  {new Date(note.createdAt).toLocaleString(undefined, {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </small>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;












































































































































































































































