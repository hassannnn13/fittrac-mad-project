import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { listDocs, removeDoc, saveDoc, subscribe } from '@/services/dataService';
import { BaseDoc, CollectionName } from '@/types';
import { toDateKey, uid as makeId } from '@/utils/date';

type NewItem<T extends BaseDoc> = Omit<T, 'id' | 'createdAt' | 'date'> & { date?: string; id?: string };

export function useCollection<T extends BaseDoc>(col: CollectionName) {
  const { user } = useAuth();
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const userId = user?.uid;

  const reload = useCallback(async () => {
    if (!userId) {
      setItems([]);
      setLoading(false);
      return;
    }
    const data = await listDocs<T>(userId, col);
    setItems(data);
    setLoading(false);
  }, [userId, col]);

  useEffect(() => {
    reload();
    if (!userId) return;
    return subscribe(userId, col, reload);
  }, [userId, col, reload]);

  const add = useCallback(
    async (data: NewItem<T>): Promise<T | undefined> => {
      if (!userId) return;
      const item = {
        ...data,
        id: data.id ?? makeId(),
        date: data.date ?? toDateKey(),
        createdAt: Date.now(),
      } as unknown as T;
      return saveDoc<T>(userId, col, item);
    },
    [userId, col],
  );

  const upsert = useCallback(
    async (item: T) => {
      if (!userId) return;
      return saveDoc<T>(userId, col, item);
    },
    [userId, col],
  );

  const remove = useCallback(
    async (id: string) => {
      if (!userId) return;
      await removeDoc(userId, col, id);
    },
    [userId, col],
  );

  return { items, loading, add, upsert, remove, reload };
}