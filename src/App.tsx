import React, { useState } from 'react';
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
import { Eye, Code2, MessageSquare } from 'lucide-react';

export default function App() {
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('preview');
  const [mobileTab, setMobileTab] = useState<'chat' | 'preview'>('chat');
  const [credits, setCredits] = useState<number>(5);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentHtml, setCurrentHtml] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isUpgradeOpen, setIsUpgradeOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);
  const [isPublishOpen, setIsPublishOpen] = useState<boolean>(false);
  const [legalType, setLegalType] = useState<'terms' | 'privacy' | null>(null);
  const [projectId, setProjectId] = useState<string>('');
  const [publishUrl, setPublishUrl] = useState<string>('');

  const [user, setUser] = useState<UserProfile>({
    name: 'Marco Rossi',
    email: 'marco.rossi@aiwebstudio.io',
    plan: 'Starter',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces',
  });

  const handleSendMessage = async (prompt: string, image?: { data: string; mime_type: string }) => {
    // Check credits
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
      // Deduct 1 credit
      setCredits((c) => Math.max(0, c - 1));

      // Prepare conversation history for context
      const conversationHistory = messages.map((m) => ({
        role: m.role,
        text: m.text,
        html: m.html,
      }));

      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          conversationHistory,
          image,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Errore durante la generazione del sito');
      }

      const generatedHtml = data.html;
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
      setMobileTab('preview'); // Automatically switch to live preview on mobile when generation finishes
    } catch (error: any) {
      console.error(error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: `Errore: ${error.message || 'Impossibile completare la richiesta. Riprova.'}`,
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

  const handlePublish = () => {
    if (!currentHtml) return;
    const newId = Math.random().toString(36).substring(2, 9);
    setProjectId(newId);
    
    // Save to localStorage (and structure ready for Supabase sync)
    const projectData = {
      id: newId,
      html: currentHtml,
      updatedAt: new Date().toISOString(),
      owner: user.email,
    };
    localStorage.setItem(`klybot_published_${newId}`, JSON.stringify(projectData));
    
    // Set public url
    setPublishUrl(`https://klybot.app/${newId}`);
    setIsPublishOpen(true);
  };

  const handleAddCredits = (amount: number, planName: string) => {
    setCredits((prev) => prev + amount);
    setUser((u) => ({ ...u, plan: planName.includes('Starter') ? 'Starter' : planName.includes('Pro') ? 'Pro' : 'Enterprise' }));
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
      {/* Navbar */}
      <Navbar
        viewport={viewport}
        setViewport={setViewport}
        credits={credits}
        onOpenUpgrade={() => setIsUpgradeOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onExportCode={handleExportCode}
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
                onPublish={handlePublish}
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
        publishUrl={publishUrl}
        projectId={projectId}
        htmlCode={currentHtml}
      />
    </div>
  );
}
