import AsyncStorage from '@react-native-async-storage/async-storage';
import { BaseDoc, CollectionName } from '@/types';

type Listener = () => void;
const listeners = new Map<string, Set<Listener>>();

const keyOf = (uid: string, col: CollectionName) => `fittrac:${uid}:${col}`;
const channel = (uid: string, col: CollectionName) => `${uid}/${col}`;

function notify(uid: string, col: CollectionName) {
  listeners.get(channel(uid, col))?.forEach((l) => l());
}

export function subscribe(uid: string, col: CollectionName, listener: Listener): () => void {
  const ch = channel(uid, col);
  if (!listeners.has(ch)) listeners.set(ch, new Set());
  listeners.get(ch)!.add(listener);
  return () => {
    listeners.get(ch)?.delete(listener);
  };
}

async function readLocal<T>(uid: string, col: CollectionName): Promise<T[]> {
  try {
    const raw = await AsyncStorage.getItem(keyOf(uid, col));
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

async function writeLocal<T>(uid: string, col: CollectionName, items: T[]) {
  await AsyncStorage.setItem(keyOf(uid, col), JSON.stringify(items));
}

export async function listDocs<T extends BaseDoc>(uid: string, col: CollectionName): Promise<T[]> {
  return readLocal<T>(uid, col);
}

export async function getLocalDoc<T extends BaseDoc>(
  uid: string,
  col: CollectionName,
  id: string,
): Promise<T | undefined> {
  const items = await readLocal<T>(uid, col);
  return items.find((i) => i.id === id);
}

export async function saveDoc<T extends BaseDoc>(uid: string, col: CollectionName, item: T): Promise<T> {
  const items = await readLocal<T>(uid, col);
  const idx = items.findIndex((i) => i.id === item.id);
  if (idx >= 0) items[idx] = item;
  else items.push(item);
  await writeLocal(uid, col, items);
  notify(uid, col);
  return item;
}

export async function removeDoc(uid: string, col: CollectionName, id: string): Promise<void> {
  const items = await readLocal<BaseDoc>(uid, col);
  await writeLocal(
    uid,
    col,
    items.filter((i) => i.id !== id),
  );
  notify(uid, col);
}