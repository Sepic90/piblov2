import { useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export function useMileage() {
  const [saving, setSaving] = useState(false);

  const addMileage = async (data) => {
    setSaving(true);
    try {
      await addDoc(collection(db, 'mileage'), {
        projectId: data.projectId,
        fromAddress: data.fromAddress,
        toAddress: data.toAddress,
        distance: Number(data.distance),
        isRoundTrip: data.isRoundTrip, // Tur/Retur toggle
        date: data.date,
        userId: data.userId,
        createdAt: serverTimestamp()
      });
      return { success: true };
    } catch (error) {
      console.error("Error saving mileage:", error);
      return { success: false, error };
    } finally {
      setSaving(false);
    }
  };

  return { addMileage, saving };
}