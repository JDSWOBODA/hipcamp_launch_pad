import { useSyncExternalStore, type SetStateAction } from 'react';

const changes = new EventTarget();
const memory = new Map<string, string>();

function read(key: string) {
  if (memory.has(key)) return memory.get(key) ?? null;
  try { return localStorage.getItem(key); } catch { return null; }
}

function restore(defaults: unknown, saved: unknown): unknown {
  if (defaults === null || typeof defaults !== 'object') return typeof saved === typeof defaults ? saved : defaults;
  if (!saved || typeof saved !== 'object') return defaults;
  return Object.fromEntries(Object.entries(defaults).map(([key, value]) => [key, restore(value, (saved as Record<string, unknown>)[key])]));
}

function decode<T extends object>(raw: string | null, defaults: T): T {
  if (raw === null) return defaults;
  try { return restore(defaults, JSON.parse(raw)) as T; } catch { return defaults; }
}

export function saveScenarioDrafts() {
  try {
    for (const [key, value] of memory) {
      localStorage.setItem(key, value);
      memory.delete(key);
    }
    return true;
  } catch {
    return false;
  }
}

export function useScenarioDraft<T extends object>(name: string, defaults: T) {
  const key = `launch-pad:assumptions:v1:${name}`;
  const raw = useSyncExternalStore(listener => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === key || event.key === null) listener();
    };
    changes.addEventListener(key, listener);
    window.addEventListener('storage', onStorage);
    return () => {
      changes.removeEventListener(key, listener);
      window.removeEventListener('storage', onStorage);
    };
  }, () => read(key));

  function setDraft(update: SetStateAction<T>) {
    const next = typeof update === 'function' ? update(decode(read(key), defaults)) : update;
    const value = JSON.stringify(next);
    try {
      localStorage.setItem(key, value);
      memory.delete(key);
    } catch {
      memory.set(key, value);
    }
    changes.dispatchEvent(new Event(key));
  }

  return [decode(raw, defaults), setDraft] as const;
}
