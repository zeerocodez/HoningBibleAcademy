'use client';

import { useRef, useState, useSyncExternalStore } from 'react';
import styles from './page.module.css';

interface JournalEntry {
  id: string;
  title: string;
  body: string;
  createdAt: string;
}

const STORAGE_KEY = 'hba-journal-entries';
const CHANGE_EVENT = 'hba-journal-changed';

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getSnapshot(): string {
  return window.localStorage.getItem(STORAGE_KEY) ?? '[]';
}

function getServerSnapshot(): string {
  return '[]';
}

function parseEntries(raw: string): JournalEntry[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistEntries(entries: JournalEntry[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export default function LearningJournal() {
  const rawEntries = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const entries = parseEntries(rawEntries);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const titleRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    if (!title.trim() && !body.trim()) return;
    const createdAt = new Date().toISOString();
    const entry: JournalEntry = {
      id: `${createdAt}-${entries.length}`,
      title: title.trim() || 'Untitled entry',
      body: body.trim(),
      createdAt,
    };
    persistEntries([entry, ...entries]);
    setTitle('');
    setBody('');
  };

  const handleDelete = (id: string) => {
    persistEntries(entries.filter((entry) => entry.id !== id));
  };

  return (
    <div className={styles.journalContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>Learning Journal</h1>
        <button className="button button-primary" onClick={() => titleRef.current?.focus()}>New Entry</button>
      </div>

      <div className={styles.editorSection}>
        <div className={styles.editor}>
          <input
            ref={titleRef}
            type="text"
            placeholder="Entry Title (e.g. Reflections on Genesis 1)"
            className={styles.inputField}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Write your reflections here..."
            className={styles.textArea}
            value={body}
            onChange={(e) => setBody(e.target.value)}
          ></textarea>
          <div className={styles.editorActions}>
            <button className="button button-secondary" onClick={() => { setTitle(''); setBody(''); }}>Cancel</button>
            <button className="button button-primary" onClick={handleSave} disabled={!title.trim() && !body.trim()}>Save Entry</button>
          </div>
        </div>
      </div>

      <div className={styles.historySection}>
        <h2>Previous Entries</h2>
        <div className={styles.entryList}>
          {entries.length === 0 ? (
            <div className={styles.emptyState}>
              <p>Your saved journal entries will appear here.</p>
              <p className={styles.hint}>Journal entries are private and stored on this device only.</p>
            </div>
          ) : (
            entries.map((entry) => (
              <div key={entry.id} className={styles.emptyState} style={{ textAlign: 'left', marginBottom: '1rem' }}>
                <h3 style={{ marginBottom: '0.25rem' }}>{entry.title}</h3>
                <p className={styles.hint} style={{ marginBottom: '0.5rem' }}>
                  {new Date(entry.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
                <p style={{ whiteSpace: 'pre-wrap' }}>{entry.body}</p>
                <button
                  className="button button-secondary"
                  style={{ marginTop: '0.75rem', padding: '0.4rem 0.85rem', fontSize: '0.85rem' }}
                  onClick={() => handleDelete(entry.id)}
                >
                  Delete Entry
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
