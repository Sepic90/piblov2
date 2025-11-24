import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, onSnapshot, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';

export function useEmployees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'employees'), orderBy('name', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setEmployees(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const addEmployee = async (data) => {
    try {
      await addDoc(collection(db, 'employees'), {
        ...data,
        createdAt: serverTimestamp()
      });
      return { success: true };
    } catch (error) {
      console.error("Error adding employee:", error);
      return { success: false, error };
    }
  };

  const updateEmployee = async (id, data) => {
    try {
      const docRef = doc(db, 'employees', id);
      await updateDoc(docRef, data);
      return { success: true };
    } catch (error) {
      return { success: false, error };
    }
  };

  const deleteEmployee = async (id) => {
    if (!window.confirm("Er du sikker? Dette kan ikke fortrydes.")) return;
    try {
      await deleteDoc(doc(db, 'employees', id));
      return { success: true };
    } catch (error) {
      return { success: false, error };
    }
  };

  return { employees, loading, addEmployee, updateEmployee, deleteEmployee };
}