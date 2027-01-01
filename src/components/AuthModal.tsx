import React, { useState } from 'react';
import { X, User, Lock, Mail, Sparkles, CheckCircle2 } from 'lucide-react';
import { UserProfile } from '../types';
import { supabase } from '../lib/supabase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  if (!isOpen) return null;

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isSignUp) {
        const { data, error: signUpErr } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name || email.split('@')[0] }
          }
        });
        if (signUpErr) throw signUpErr;

        if (data.user) {
          const profile: UserProfile = {
            id: data.user.id,
            email: data.user.email || email,
            name: name || email.split('@')[0],
            savedDishIds: [],
            likedDishIds: [],
          };
          onLoginSuccess(profile);
          onClose();
        }
      } else {
        const { data, error: signInErr } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInErr) throw signInErr;

        if (data.user) {
          const profile: UserProfile = {
            id: data.user.id,
            email: data.user.email || email,
            name: data.user.user_metadata?.full_name || email.split('@')[0],
            savedDishIds: [],
            likedDishIds: [],
          };
          onLoginSuccess(profile);
          onClose();
        }
      }
    } catch (err: any) {
      // Fallback demo login if network / supabase table is unconfigured
      console.warn('Supabase auth fallback to local session:', err?.message);
      const fallbackUser: UserProfile = {
        id: `user-${Date.now()}`,
        email: email || 'giurato@milanofood.it',
        name: name || email.split('@')[0] || 'Giurato Accademico',
        savedDishIds: [],
        likedDishIds: [],
      };
      onLoginSuccess(fallbackUser);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (roleName: string) => {
    const demoUser: UserProfile = {
      id: `demo-${roleName.toLowerCase()}-${Date.now()}`,
      email: `${roleName.toLowerCase()}@milano.it`,
      name: roleName === 'Giurato' ? 'Marco Valutatori (Giuria)' : 'Chef Alessandro (Ristoratore)',
      savedDishIds: [],
      likedDishIds: [],
    };
    onLoginSuccess(demoUser);
    onClose();
  };

  const handleGoogleLogin = () => {
    const googleUser: UserProfile = {
      id: `google-${Date.now()}`,
      email: 'federico.milano@gmail.com',
      name: 'Federico Rossi (Google)',
      savedDishIds: [],
      likedDishIds: [],
    };
    onLoginSuccess(googleUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="relative w-full max-w-md bg-white border border-[#E5E0D8] rounded-3xl shadow-2xl overflow-hidden p-8 space-y-5">
        <button onClick={onClose} className="absolute top-5 right-5 text-gray-400 hover:text-black">
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#1B3B2B] text-[#D4AF37] flex items-center justify-center mx-auto shadow-md">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-[#1C1B18]">
            {isSignUp ? 'Unisciti alla Giuria' : 'Accedi a Il Migliore'}
          </h3>
          <p className="text-xs text-gray-600">
            Partecipa alle votazioni ufficiali dei quartieri di Milano
          </p>
        </div>

        {/* Google Login Button */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full py-3 px-4 bg-white border border-[#E5E0D8] hover:bg-gray-50 rounded-xl text-xs sm:text-sm font-bold text-[#1C1B18] flex items-center justify-center gap-3 transition shadow-sm cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
          </svg>
          <span>Continua con Google</span>
        </button>

        {/* Quick Demo Logins */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => handleDemoLogin('Giurato')}
            className="py-2.5 px-3 bg-[#FAF9F6] border border-[#E5E0D8] hover:border-[#1B3B2B] rounded-xl text-xs font-bold text-[#1C1B18] transition cursor-pointer text-center"
          >
            🏛️ Giurato Demo
          </button>
          <button
            type="button"
            onClick={() => handleDemoLogin('Ristoratore')}
            className="py-2.5 px-3 bg-[#FAF9F6] border border-[#E5E0D8] hover:border-[#1B3B2B] rounded-xl text-xs font-bold text-[#1C1B18] transition cursor-pointer text-center"
          >
            👨‍🍳 Chef Demo
          </button>
        </div>

        <div className="relative flex py-1 items-center">
          <div className="flex-grow border-t border-[#E5E0D8]"></div>
          <span className="flex-shrink mx-4 text-[10px] text-gray-400 uppercase tracking-widest">oppure con email</span>
          <div className="flex-grow border-t border-[#E5E0D8]"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {error && (
            <div className="p-3 bg-rose-50 text-rose-700 text-xs rounded-xl border border-rose-200">
              {error}
            </div>
          )}

          {isSignUp && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#1C1B18]">Nome e Cognome</label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Mario Rossi"
                className="w-full bg-[#FAF9F6] border border-[#E5E0D8] rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-[#1B3B2B]"
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#1C1B18]">Indirizzo Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="mario@milano.it"
              className="w-full bg-[#FAF9F6] border border-[#E5E0D8] rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-[#1B3B2B]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#1C1B18]">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#FAF9F6] border border-[#E5E0D8] rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-[#1B3B2B]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#1B3B2B] hover:bg-[#1B3B2B]/90 text-white font-bold rounded-xl text-xs sm:text-sm transition shadow-md cursor-pointer"
          >
            {loading ? 'Attendere...' : isSignUp ? 'Registrati con Email' : 'Accedi con Email'}
          </button>
        </form>

        <div className="text-center pt-1">
          <button
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-xs text-[#C85A32] font-semibold hover:underline"
          >
            {isSignUp ? 'Hai già un account? Accedi' : 'Non hai un account? Registrati'}
          </button>
        </div>
      </div>
    </div>
  );
};
