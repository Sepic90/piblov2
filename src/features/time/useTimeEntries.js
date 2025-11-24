import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

export function useTimeEntries() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app with 1000s of entries, we would limit this (e.g. last 30 days)
    // For now, we fetch all to keep it simple.
    const q = query(collection(db, 'time_entries'), orderBy('date', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setEntries(list);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { entries, loading };
}