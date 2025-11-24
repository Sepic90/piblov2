import { useState } from 'react';
import { db, storage } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import imageCompression from 'browser-image-compression';

export function useExpenses() {
  const [uploading, setUploading] = useState(false);

  const addExpense = async (expenseData, imageFile) => {
    setUploading(true);
    try {
      let receiptUrl = null;

      // 1. Image Compression & Upload
      if (imageFile) {
        console.log(`Original size: ${imageFile.size / 1024 / 1024} MB`);
        
        const options = {
          maxSizeMB: 0.5, // Compress to max 0.5MB
          maxWidthOrHeight: 1920,
          useWebWorker: true
        };

        const compressedFile = await imageCompression(imageFile, options);
        console.log(`Compressed size: ${compressedFile.size / 1024 / 1024} MB`);

        // Upload to Firebase Storage
        const storageRef = ref(storage, `receipts/${Date.now()}_${imageFile.name}`);
        const snapshot = await uploadBytes(storageRef, compressedFile);
        receiptUrl = await getDownloadURL(snapshot.ref);
      }

      // 2. Save Data to Firestore
      // We explicitly convert price to a Number to avoid string math later
      await addDoc(collection(db, 'expenses'), {
        projectId: expenseData.projectId,
        description: expenseData.description,
        supplier: expenseData.supplier,
        price: Number(expenseData.price), 
        date: expenseData.date,
        receiptUrl: receiptUrl,
        createdBy: expenseData.userId,
        createdAt: serverTimestamp()
      });

      return { success: true };
    } catch (error) {
      console.error("Error adding expense:", error);
      return { success: false, error };
    } finally {
      setUploading(false);
    }
  };

  return { addExpense, uploading };
}