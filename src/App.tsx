/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from './store/useAppStore';
import Sidebar from './components/sidebar/Sidebar';
import Editor from './components/editor/Editor';
import AIPanel from './components/ai/AIPanel';
import AuthScreen from './components/AuthScreen';
import { PanelLeft, PanelRight, Sparkles } from 'lucide-react';

export default function App() {
  const { 
    user,
    isSidebarOpen, 
    isAIPanelOpen, 
    toggleSidebar, 
    toggleAIPanel,
    currentNote,
    addNote,
    notes
  } = useAppStore();

  useEffect(() => {
    // Initialize with a default note if empty
    if (user && notes.length === 0) {
      addNote('Welcome to MarkdownOS X');
    }
  }, [user]);

  if (!user) {
    return <AuthScreen />;
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-surface text-white/80">
      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 280, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="h-full border-r border-outline-variant/5 bg-surface-container-low"
          >
            <Sidebar />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="relative flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="flex h-14 items-center justify-between px-4 border-b border-outline-variant/5 bg-surface/50 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <button 
              onClick={toggleSidebar}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors"
            >
              <PanelLeft size={20} className={isSidebarOpen ? 'text-primary' : 'text-white/40'} />
            </button>
            <h1 className="text-sm font-medium tracking-tight text-white/90">
              {currentNote?.title || 'MarkdownOS X'}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={toggleAIPanel}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                isAIPanelOpen 
                ? 'bg-tertiary text-surface shadow-[0_0_15px_rgba(250,176,255,0.4)]' 
                : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              <Sparkles size={14} />
              <span>AI Assistant</span>
            </button>
            <button 
              onClick={toggleAIPanel}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors"
            >
              <PanelRight size={20} className={isAIPanelOpen ? 'text-tertiary' : 'text-white/40'} />
            </button>
          </div>
        </header>

        {/* Editor Area */}
        <div className="flex-1 overflow-hidden">
          <Editor />
        </div>
      </main>

      {/* AI Panel */}
      <AnimatePresence mode="wait">
        {isAIPanelOpen && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-[400px] border-l border-outline-variant/5 bg-surface-container-low shadow-2xl z-20"
          >
            <AIPanel />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

