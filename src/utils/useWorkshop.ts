import { useEffect, useRef, useState, useMemo } from 'react';
import { createStore, entries, set, del } from 'idb-keyval';
import type { Deck } from './presentations';
import type { SavedWhiteboardNote } from '../types/studio';

type Resource = Deck | SavedWhiteboardNote;

// One transaction per edited document. A quota error must never claim a successful save.
export function useWorkshop(scope = '') {
  const db = useMemo(() => createStore('maisua-resources' + scope, 'resources'), [scope]);
  const [docs, update] = useState<Record<string, Resource>>({});
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState(0);
  const [failed, setFailed] = useState<string[]>([]);
  const touched = useRef(new Set<string>());
  function load() {
    Promise.resolve()
      .then(() => entries<string, Resource>(db))
      .then((rows) => {
        setFailed((s) => s.filter((k) => k !== 'load'));
        update((current) => ({
          ...Object.fromEntries(rows.filter(([key]) => !touched.current.has(key))),
          ...current,
        }));
      })
      .catch(() => setFailed((s) => (s.includes('load') ? s : [...s, 'load'])))
      .finally(() => setReady(true));
  }
  useEffect(load, []);
  function change(key: string, doc?: Resource) {
    touched.current.add(key);
    update((prev) => {
      const next = { ...prev };
      if (doc) next[key] = doc;
      else delete next[key];
      return next;
    });
    setPending((n) => n + 1);
    Promise.resolve()
      .then(() => (doc ? set(key, doc, db) : del(key, db)))
      .then(() => setFailed((s) => s.filter((x) => x !== key)))
      .catch(() => setFailed((s) => (s.includes(key) ? s : [...s, key])))
      .finally(() => setPending((n) => n - 1));
  }
  const all = Object.values(docs);
  return {
    decks: all.filter((x): x is Deck => 'slides' in x).sort((a, b) => b.updated - a.updated),
    boards: all
      .filter((x): x is SavedWhiteboardNote => 'dataUrl' in x)
      .sort((a, b) => b.updatedAt - a.updatedAt),
    ready,
    pending,
    failed: !!failed.length,
    save: (item: Resource) => change(item.id, item),
    remove: (id: string) => change(id),
    retry: () => failed.forEach((key) => (key === 'load' ? load() : change(key, docs[key]))),
  };
}
