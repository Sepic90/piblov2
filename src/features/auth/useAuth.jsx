import { useState, useEffect, createContext, useContext } from 'react';
import { auth } from '@/lib/firebase';
import { 
  signInWithEmailAndPassword, 
  signOut as firebaseSignOut, 
  onAuthStateChanged 
} from 'firebase/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // For testing v2.0 without a database, we simulate roles here.
  // In Phase 3, we will fetch this from Firestore 'employees' collection.
  const [role, setRole] = useState(localStorage.getItem('piblo_role') || 'admin');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const logout = async () => {
    await firebaseSignOut(auth);
    localStorage.removeItem('piblo_role'); // Clear role preference
  };

  const switchRole = (newRole) => {
    setRole(newRole);
    localStorage.setItem('piblo_role', newRole);
    // Force a reload to reset routes effectively
    window.location.href = newRole === 'admin' ? '/' : '/app';
  };

  const value = {
    user,
    role,
    loading,
    login,
    logout,
    switchRole
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  return useContext(AuthContext);
};