import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { doc, getDoc, collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';

export function useProjectDetails(projectId) {
  const [project, setProject] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [mileage, setMileage] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!projectId) return;

    async function fetchProject() {
      // 1. Fetch Project Metadata (Static)
      const docRef = doc(db, 'projects', projectId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setProject({ id: docSnap.id, ...docSnap.data() });
      }
    }

    // 2. Listen to Expenses (Real-time)
    const expQuery = query(
      collection(db, 'expenses'), 
      where('projectId', '==', projectId),
      orderBy('date', 'desc')
    );
    
    const unsubExpenses = onSnapshot(expQuery, (snap) => {
      setExpenses(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    // 3. Listen to Mileage (Real-time)
    const milQuery = query(
      collection(db, 'mileage'), 
      where('projectId', '==', projectId),
      orderBy('date', 'desc')
    );

    const unsubMileage = onSnapshot(milQuery, (snap) => {
      setMileage(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    fetchProject().then(() => setLoading(false));

    return () => {
      unsubExpenses();
      unsubMileage();
    };
  }, [projectId]);

  return { project, expenses, mileage, loading };
}