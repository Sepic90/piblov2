import { useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export function useTime() {
  const [saving, setSaving] = useState(false);

  const addTimeEntry = async (data) => {
    setSaving(true);
    try {
      await addDoc(collection(db, 'time_entries'), {
        projectId: data.projectId,
        date: data.date,
        hours: Number(data.hours),
        description: data.description,
        isBillable: data.isBillable, // True/False
        userId: data.userId,
        createdAt: serverTimestamp()
      });
      return { success: true };
    } catch (error) {
      console.error("Error saving time:", error);
      return { success: false, error };
    } finally {
      setSaving(false);
    }
  };

  return { addTimeEntry, saving };
}