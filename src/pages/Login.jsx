import React, { useState } from 'react';
import { useAuth } from '@/features/auth/useAuth';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedRole, setSelectedRole] = useState('admin');
  
  const { login, switchRole } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      // Set the simulated role logic
      switchRole(selectedRole);
      // Navigation is handled by the Role Switcher in useAuth or App.jsx
    } catch (err) {
      console.error(err);
      setError('Kunne ikke logge ind. Tjek email og kodeord.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl border border-slate-100">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-piblo-blue mb-2">Piblo</h1>
          <p className="text-slate-500">Log ind for at fortsætte</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input 
            label="Email" 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
            required 
            placeholder="mail@firma.dk"
          />
          <Input 
            label="Kodeord" 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            required 
            placeholder="••••••••"
          />

          {/* Dev Only: Role Selector */}
          <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200">
            <label className="block text-xs font-bold text-yellow-800 mb-2 uppercase tracking-wide">
              Simuler Rolle (Dev Mode)
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSelectedRole('admin')}
                className={`flex-1 py-2 text-sm rounded-md transition-colors ${selectedRole === 'admin' ? 'bg-yellow-500 text-white' : 'bg-white text-yellow-800'}`}
              >
                Kontor (Admin)
              </button>
              <button
                type="button"
                onClick={() => setSelectedRole('worker')}
                className={`flex-1 py-2 text-sm rounded-md transition-colors ${selectedRole === 'worker' ? 'bg-yellow-500 text-white' : 'bg-white text-yellow-800'}`}
              >
                Marken (Mobil)
              </button>
            </div>
          </div>

          {error && <div className="text-red-500 text-sm text-center bg-red-50 p-2 rounded">{error}</div>}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Logger ind...' : 'Log ind'}
          </Button>
        </form>
      </div>
    </div>
  );
}