import React, { useState, useEffect } from 'react';
import { ViewportMode, WorkspaceTab, ChatMessage, UserProfile } from './types';
import { Navbar } from './components/Navbar';
import { ChatPanel } from './components/ChatPanel';
import { PreviewPanel } from './components/PreviewPanel';
import { SourceCodePanel } from './components/SourceCodePanel';
import { UpgradeModal } from './components/UpgradeModal';
import { AuthModal } from './components/AuthModal';
import { LegalModal } from './components/LegalModal';
import { ContactModal } from './components/ContactModal';
import { PublishModal } from './components/PublishModal';
import { Footer } from './components/Footer';
import { PromoVideoStudio } from './components/PromoVideoStudio';

import { Eye, Code2, MessageSquare, Loader2 } from 'lucide-react';
import { supabase } from './lib/supabase';
import { generateWebsiteClient } from './lib/gemini';

const DEFAULT_DEMO_HTML = `<!doctype html>
<html lang="it" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Klybot Demo - SaaS AI Platform</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-950 text-slate-100 font-sans antialiased min-h-screen">
  <!-- Navbar -->
  <header class="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
    <div class="flex items-center gap-2">
      <div class="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-lg">K</div>
      <span class="font-bold text-lg text-white">Klybot SaaS</span>
    </div>
    <nav class="hidden md:flex items-center gap-6 text-sm text-slate-300">
      <a href="#features" class="hover:text-white transition">Funzionalità</a>
      <a href="#demo" class="hover:text-white transition">Demo Interattiva</a>
      <a href="#pricing" class="hover:text-white transition">Prezzi</a>
    </nav>
    <button onclick="alert('Benvenuto in Klybot! Genera il tuo sito dalla chat.')" class="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded-xl transition shadow-lg shadow-indigo-600/30">
      Inizia Gratis
    </button>
  </header>

  <!-- Hero Section -->
  <section class="max-w-6xl mx-auto px-6 py-20 text-center space-y-6">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium">
      ✨ Generato con Klybot AI
    </div>
    <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
      Crea interfacce web straordinarie in <span class="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">pochi secondi</span>
    </h1>
    <p class="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg">
      La piattaforma all-in-one potenziata da intelligenza artificiale per creare landing page, dashboard e app web interattive senza scrivere codice.
    </p>
    <div class="flex justify-center gap-4 pt-4">
      <a href="#demo" class="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-6 py-3 rounded-xl transition shadow-lg shadow-indigo-600/30">
        Prova la Demo
      </a>
      <a href="#features" class="border border-slate-800 hover:bg-slate-900 text-slate-300 font-medium px-6 py-3 rounded-xl transition">
        Scopri di più
      </a>
    </div>
  </section>

  <!-- Interactive Demo Card -->
  <section id="demo" class="max-w-4xl mx-auto px-6 py-12">
    <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
      <div class="flex items-center justify-between border-b border-slate-800 pb-4">
        <h3 class="text-lg font-bold text-white flex items-center gap-2">📊 Widget Interattivo LocalStorage</h3>
        <span class="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-full">Attivo</span>
      </div>
      <p class="text-sm text-slate-400">Inserisci una nuova attività o task per testare la persistenza locale:</p>
      <div class="flex gap-2">
        <input id="taskInput" type="text" placeholder="Es. Progettare nuova landing page..." class="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500" />
        <button onclick="addTask()" class="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition">Aggiungi</button>
      </div>
      <ul id="taskList" class="space-y-2 pt-2">
        <!-- Dynamic items -->
      </ul>
    </div>
  </section>

  <!-- Footer -->
  <footer class="border-t border-slate-800 py-8 text-center text-xs text-slate-500">
    © 2026 Klybot Platform. Tutti i diritti riservati.
  </footer>

  <script>
    let tasks = JSON.parse(localStorage.getItem('klybot_demo_tasks')) || [
      { id: 1, text: 'Configurare progetto con Gemini AI' },
      { id: 2, text: 'Esportare codice HTML in produzione' }
    ];

    function renderTasks() {
      const list = document.getElementById('taskList');
      list.innerHTML = '';
      tasks.forEach((t, i) => {
        const li = document.createElement('li');
        li.className = 'flex items-center justify-between p-3 bg-slate-950/60 border border-slate-800 rounded-xl text-sm text-slate-300';
        li.innerHTML = '<span>' + t.text + '</span><button onclick="removeTask(' + i + ')" class="text-rose-400 hover:text-rose-300 text-xs">Elimina</button>';
        list.appendChild(li);
      });
      localStorage.setItem('klybot_demo_tasks', JSON.stringify(tasks));
    }

    function addTask() {
      const input = document.getElementById('taskInput');
      if (!input.value.trim()) return;
      tasks.push({ id: Date.now(), text: input.value.trim() });
      input.value = '';
      renderTasks();
    }

    function removeTask(index) {
      tasks.splice(index, 1);
      renderTasks();
    }

    renderTasks();
  </script>
</body>
</html>`;

export default function App() {
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('preview');
  const [mobileTab, setMobileTab] = useState<'chat' | 'preview'>('chat');
  const [credits, setCredits] = useState<number>(5);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentHtml, setCurrentHtml] = useState<string>(() => {
    return localStorage.getItem('klybot_last_html') || DEFAULT_DEMO_HTML;
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isUpgradeOpen, setIsUpgradeOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);
  const [isPublishOpen, setIsPublishOpen] = useState<boolean>(false);
  const [isVideoStudioOpen, setIsVideoStudioOpen] = useState(false);

  const [legalType, setLegalType] = useState<'terms' | 'privacy' | null>(null);

  // Save currentHtml to localStorage whenever it changes
  useEffect(() => {
    if (currentHtml) {
      localStorage.setItem('klybot_last_html', currentHtml);
    }
  }, [currentHtml]);

  // Standalone published view state (when ?site=ID is present)
  const [publishedHtml, setPublishedHtml] = useState<string | null>(null);
  const [loadingPublished, setLoadingPublished] = useState<boolean>(false);

  const [userId, setUserId] = useState<string | null>(null);
  const [user, setUser] = useState<UserProfile>({
    name: 'Ospite',
    email: 'ospite@aiwebstudio.local',
    plan: 'Free',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces',
  });

  // Check URL query parameters for published site (?site=ID) and auth session on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const siteId = params.get('site');

    if (siteId) {
      fetchPublishedSite(siteId);
    }

    // Check Supabase Auth Session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        handleUserSession(session.user);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        handleUserSession(session.user);
      } else {
        setUserId(null);
        setUser({
          name: 'Ospite',
          email: 'ospite@aiwebstudio.local',
          plan: 'Free',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces',
        });
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleUserSession = async (authUser: any) => {
    setUserId(authUser.id);
    const email = authUser.email || 'utente@klybot.io';
    const fullName = authUser.user_metadata?.full_name || email.split('@')[0];

    // Fetch credits from profiles table
    let userCredits = 5;
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('credits, full_name')
      .eq('id', authUser.id)
      .single();

    if (profile) {
      userCredits = profile.credits ?? 5;
    } else {
      // Create profile row if missing
      await supabase.from('profiles').upsert({
        id: authUser.id,
        full_name: fullName,
        credits: 5,
        updated_at: new Date(),
      });
    }

    setCredits(userCredits);
    setUser({
      name: profile?.full_name || fullName,
      email: email,
      plan: userCredits > 20 ? 'Pro' : 'Starter',
      avatar: authUser.user_metadata?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces',
    });
  };

  const fetchPublishedSite = async (siteId: string) => {
    setLoadingPublished(true);
    try {
      // 1. Try Supabase published_sites table
      const { data, error } = await supabase
        .from('published_sites')
        .select('html_code')
        .eq('id', siteId)
        .single();

      if (data && data.html_code) {
        setPublishedHtml(data.html_code);
        return;
      }

      // 2. Fallback to localStorage
      const localData = localStorage.getItem(`klybot_site_${siteId}`);
      if (localData) {
        const parsed = JSON.parse(localData);
        if (parsed.html_code) {
          setPublishedHtml(parsed.html_code);
          return;
        }
      }

      setPublishedHtml('<h1>Sito non trovato o rimosso.</h1>');
    } catch (err) {
      console.error(err);
      setPublishedHtml('<h1>Errore nel caricamento del sito pubblicato.</h1>');
    } finally {
      setLoadingPublished(false);
    }
  };

  const refreshCreditsFromSupabase = async () => {
    if (!userId) return;
    const { data } = await supabase
      .from('profiles')
      .select('credits')
      .eq('id', userId)
      .single();
    if (data && typeof data.credits === 'number') {
      setCredits(data.credits);
    }
  };

  const handleSendMessage = async (prompt: string, image?: { data: string; mime_type: string }) => {
    if (credits <= 0) {
      setIsUpgradeOpen(true);
      return;
    }

    const userMsgId = Date.now().toString();
    const newUserMsg: ChatMessage = {
      id: userMsgId,
      role: 'user',
      text: prompt,
      image: image ? image.data : undefined,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setIsLoading(true);

    try {
      const conversationHistory = messages.map((m) => ({
        role: m.role,
        text: m.text,
        html: m.html,
      }));

      // Call Gemini SDK directly client-side
      const generatedHtml = await generateWebsiteClient(prompt, conversationHistory, image);

      if (!generatedHtml) {
        throw new Error('Nessun codice HTML generato da Gemini.');
      }

      // Deduct 1 credit ONLY after successful generation
      const newCredits = Math.max(0, credits - 1);
      setCredits(newCredits);

      // Update profiles table in Supabase if logged in
      if (userId) {
        await supabase
          .from('profiles')
          .update({ credits: newCredits, updated_at: new Date() })
          .eq('id', userId);
      }

      setCurrentHtml(generatedHtml);

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: 'Ecco il codice aggiornato del tuo sito web. Puoi visualizzarlo nell\'Anteprima Live o esplorare il Codice Sorgente.',
        html: generatedHtml,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMsg]);
      setActiveTab('preview');
      setMobileTab('preview');
    } catch (error: any) {
      console.error(error);
      const isBusyServer =
        error?.message && error.message.includes('I server AI sono momentaneamente molto occupati');
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: isBusyServer
          ? error.message
          : `Errore: ${error.message || 'Impossibile completare la richiesta. Riprova.'}`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportCode = () => {
    if (!currentHtml) return;
    const blob = new Blob([currentHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'index.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleAddCredits = (amount: number, planName: string) => {
    const newCredits = credits + amount;
    setCredits(newCredits);
    setUser((u) => ({ ...u, plan: planName.includes('Starter') ? 'Starter' : planName.includes('Pro') ? 'Pro' : 'Enterprise' }));
    if (userId) {
      supabase
        .from('profiles')
        .update({ credits: newCredits, updated_at: new Date() })
        .eq('id', userId);
    }
  };

  // If opened via ?site=ID, render standalone fullscreen website
  if (window.location.search.includes('site=')) {
    if (loadingPublished) {
      return (
        <div className="flex h-[100dvh] w-screen items-center justify-center bg-slate-950 text-white gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-indigo-400" />
          <span>Caricamento sito pubblicato da Supabase...</span>
        </div>
      );
    }
    return (
      <div className="h-[100dvh] w-screen overflow-hidden">
        <iframe
          title="Sito Pubblicato"
          srcDoc={publishedHtml || ''}
          className="w-full h-full border-0"
          sandbox="allow-scripts allow-modals allow-forms allow-same-origin"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[100dvh] w-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
      {/* Navbar */}
      <Navbar
        viewport={viewport}
        setViewport={setViewport}
        credits={credits}
        onOpenUpgrade={() => setIsUpgradeOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onExportCode={handleExportCode}
        onOpenVideoStudio={() => setIsVideoStudioOpen(true)}

        user={user}
        hasCode={!!currentHtml}
      />

      {/* Mobile Top Tabs Switcher (Visible only on small screens) */}
      <div className="lg:hidden flex border-b border-slate-800 bg-slate-900 px-4 py-2 shrink-0 z-30">
        <div className="grid grid-cols-2 w-full bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setMobileTab('chat')}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium transition ${
              mobileTab === 'chat'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <MessageSquare className="w-4 h-4" /> Chat AI
          </button>
          <button
            onClick={() => setMobileTab('preview')}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium transition ${
              mobileTab === 'preview'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Eye className="w-4 h-4" /> Anteprima Live
          </button>
        </div>
      </div>

      {/* Main Layout: Split on desktop, tabbed on mobile */}
      <main className="flex-1 flex overflow-hidden relative">
        {/* Left Panel: Chat */}
        <div
          className={`absolute inset-0 lg:relative lg:inset-auto lg:flex lg:w-[32%] xl:w-[30%] h-full z-20 bg-slate-900 transition-transform duration-300 ${
            mobileTab === 'chat' ? 'flex translate-x-0' : 'hidden lg:flex -translate-x-full lg:translate-x-0'
          }`}
        >
          <ChatPanel
            messages={messages}
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
          />
        </div>

        {/* Right Panel: Workspace */}
        <div
          className={`absolute inset-0 lg:relative lg:inset-auto lg:flex-1 flex flex-col h-full bg-slate-950 overflow-hidden relative z-10 ${
            mobileTab === 'preview' ? 'flex translate-x-0' : 'hidden lg:flex translate-x-full lg:translate-x-0'
          }`}
        >
          {/* Workspace Tabs Header (Desktop & Mobile inside preview view) */}
          <div className="h-12 border-b border-slate-800 bg-slate-900/40 px-4 sm:px-6 flex items-center justify-between z-10 shrink-0">
            <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-1">
              <button
                onClick={() => setActiveTab('preview')}
                className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-lg text-xs font-medium transition ${
                  activeTab === 'preview'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Eye className="w-4 h-4" /> Anteprima
              </button>
              <button
                onClick={() => setActiveTab('code')}
                className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-lg text-xs font-medium transition ${
                  activeTab === 'code'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Code2 className="w-4 h-4" /> Codice
              </button>
            </div>

            <div className="text-xs text-slate-400 hidden sm:block">
              {activeTab === 'preview' ? 'Rendering iframe sicuro' : 'HTML5 / Tailwind CSS'}
            </div>
          </div>

          {/* Active Tab Content */}
          <div className="flex-1 overflow-hidden relative">
            {activeTab === 'preview' ? (
              <PreviewPanel
                htmlCode={currentHtml}
                viewport={viewport}
                setViewport={setViewport}
                onPublish={() => setIsPublishOpen(true)}
                hasCode={!!currentHtml}
              />
            ) : (
              <SourceCodePanel
                htmlCode={currentHtml}
                onExportCode={handleExportCode}
              />
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer
        onOpenLegal={(type) => setLegalType(type)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Modals */}
      <UpgradeModal
        isOpen={isUpgradeOpen}
        onClose={() => setIsUpgradeOpen(false)}
        onAddCredits={handleAddCredits}
        user={user}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        user={user}
        onUpdateUser={setUser}
        onRefreshCredits={refreshCreditsFromSupabase}
        onOpenLegal={(type) => setLegalType(type)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      <LegalModal
        isOpen={legalType !== null}
        onClose={() => setLegalType(null)}
        type={legalType || 'terms'}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <PublishModal
        isOpen={isPublishOpen}
        onClose={() => setIsPublishOpen(false)}
        htmlCode={currentHtml}
        userId={userId || undefined}
      />
      <PromoVideoStudio
  isOpen={isVideoStudioOpen}
  onClose={() => setIsVideoStudioOpen(false)}
/>
          </div>
  );
}
