import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';

export function useProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Listen to projects in real-time
    const q = query(collection(db, 'projects'), orderBy('projectNumber', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const projectList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProjects(projectList);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const addProject = async (data) => {
    try {
      const year = new Date().getFullYear();
      const randomId = Math.floor(1000 + Math.random() * 9000); 
      const projectNumber = `${year}-${randomId}`;

      // Construct the full address string for easy searching later
      const fullAddress = `${data.street}, ${data.zip} ${data.city}`;

      await addDoc(collection(db, 'projects'), {
        projectNumber,
        name: data.name,
        description: data.description || '',
        
        // Customer Info
        customerName: data.customerName,
        customerEmail: data.customerEmail || '',
        customerPhone: data.customerPhone || '',
        
        // Address Split
        street: data.street,
        zip: data.zip,
        city: data.city,
        fullAddress: fullAddress,

        status: 'I gang',
        createdAt: serverTimestamp()
      });
      return { success: true };
    } catch (error) {
      console.error("Error creating project:", error);
      return { success: false, error };
    }
  };

  return { projects, loading, addProject };
}