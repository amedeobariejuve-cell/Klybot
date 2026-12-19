import React, { useState } from 'react';
import { X, User as UserIcon, Mail, Lock, LogOut, Shield, Loader2, FileText, ShieldCheck, MessageSquare } from 'lucide-react';
import { UserProfile } from '../types';
import { supabase } from '../lib/supabase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onUpdateUser: (updated: UserProfile) => void;
  onRefreshCredits: () => void;
  onOpenLegal: (type: 'terms' | 'privacy') => void;
  onOpenContact: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  user,
  onUpdateUser,
  onRefreshCredits,
  onOpenLegal,
  onOpenContact,
}) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState(user.name);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name }
          }
        });
        if (error) throw error;

        if (data.user) {
          // Create or ensure profile row
          await supabase.from('profiles').upsert({
            id: data.user.id,
            full_name: name,
            credits: 5,
            updated_at: new Date(),
          });
          setSuccessMsg('Registrazione completata! Accesso effettuato.');
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;

        if (data.user) {
          setSuccessMsg('Login effettuato con successo!');
        }
      }

      onRefreshCredits();
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err: any) {
      setErrorMsg(err.message || 'Errore durante autenticazione Supabase');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    onUpdateUser({
      name: 'Ospite',
      email: 'ospite@aiwebstudio.local',
      plan: 'Free',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces',
    });
    onClose();
  };

  const isGuest = user.email.includes('aiwebstudio.local');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fadeIn">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <UserIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Supabase Auth & Profilo</h2>
              <p className="text-xs text-slate-400">Gestisci account e crediti</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 overflow-y-auto">
          <div className="flex items-center gap-4 pb-4 border-b border-slate-800">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-16 h-16 rounded-full border-2 border-indigo-500/50 object-cover"
            />
            <div>
              <h3 className="font-semibold text-white text-base">{user.name}</h3>
              <p className="text-xs text-slate-400">{user.email}</p>
              <div className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                <Shield className="w-3 h-3" /> Piano: {user.plan}
              </div>
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs">
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs">
              {successMsg}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="space-y-3">
            <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 mb-4">
              <button
                type="button"
                onClick={() => setIsSignUp(false)}
                className={`flex-1 py-2 rounded-lg text-xs font-medium transition ${
                  !isSignUp ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                Accedi
              </button>
              <button
                type="button"
                onClick={() => setIsSignUp(true)}
                className={`flex-1 py-2 rounded-lg text-xs font-medium transition ${
                  isSignUp ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                Registrati
              </button>
            </div>

            {isSignUp && (
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Nome Completo</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition"
                    placeholder="Il tuo nome"
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition"
                  placeholder="tua@email.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition"
                  placeholder="••••••••"
                  required
                  minLength={6}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium transition shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {isSignUp ? 'Crea Account Supabase' : 'Accedi a Supabase'}
            </button>
          </form>

          {!isGuest && (
            <div className="pt-4 flex items-center justify-between border-t border-slate-800">
              <button
                type="button"
                onClick={handleLogout}
                className="px-4 py-2 rounded-xl border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 text-sm font-medium transition flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" /> Esci dall'account
              </button>
            </div>
          )}

          {/* Mobile Legal & Contact Links */}
          <div className="pt-4 border-t border-slate-800 space-y-2.5">
            <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
              Informazioni & Legale
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => { onClose(); onOpenLegal('terms'); }}
                className="flex items-center gap-1.5 text-slate-300 hover:text-indigo-400 transition text-left"
              >
                <FileText className="w-3.5 h-3.5 text-indigo-400 shrink-0" /> Termini e Condizioni
              </button>
              <button
                type="button"
                onClick={() => { onClose(); onOpenLegal('privacy'); }}
                className="flex items-center gap-1.5 text-slate-300 hover:text-indigo-400 transition text-left"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-400 shrink-0" /> Privacy Policy
              </button>
            </div>
            <div>
              <button
                type="button"
                onClick={() => { onClose(); onOpenContact(); }}
                className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-indigo-400 transition"
              >
                <MessageSquare className="w-3.5 h-3.5 text-indigo-400 shrink-0" /> Contatti & Supporto
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
