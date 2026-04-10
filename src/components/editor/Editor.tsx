import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useAppStore } from '../../store/useAppStore';
import { Maximize2, Minimize2, Eye, Code, CheckCircle2, Wand2, MessageSquare, BrainCircuit, FileText } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export default function Editor() {
  const { currentNote, updateNote } = useAppStore();
  const [view, setView] = useState<'split' | 'edit' | 'preview'>('split');
  const [showCommands, setShowCommands] = useState(false);
  const { executeAIAction } = useAppStore();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === '/') {
      setShowCommands(true);
    } else if (e.key === 'Escape') {
      setShowCommands(false);
    }
  };

  const runCommand = (action: 'grammar' | 'rewrite' | 'summary' | 'decision') => {
    executeAIAction(action);
    setShowCommands(false);
  };

  if (!currentNote) {
    return (
      <div className="flex h-full items-center justify-center text-white/20">
        <div className="text-center">
          <FileText size={48} className="mx-auto mb-4 opacity-10" />
          <p>Select or create a note to start writing</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-surface">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-6 py-2 border-b border-outline-variant/5 bg-surface-container-low/30">
        <div className="flex items-center gap-4">
          <input 
            type="text" 
            value={currentNote.title}
            onChange={(e) => updateNote(currentNote.id, { title: e.target.value })}
            className="bg-transparent text-lg font-bold text-white outline-none w-64"
            placeholder="Note Title"
          />
        </div>
        
        <div className="flex items-center bg-surface-container rounded-lg p-1">
          <button 
            onClick={() => setView('edit')}
            className={`p-1.5 rounded-md transition-all ${view === 'edit' ? 'bg-surface-bright text-primary shadow-sm' : 'text-white/40 hover:text-white/60'}`}
            title="Edit Mode"
          >
            <Code size={16} />
          </button>
          <button 
            onClick={() => setView('split')}
            className={`p-1.5 rounded-md transition-all ${view === 'split' ? 'bg-surface-bright text-primary shadow-sm' : 'text-white/40 hover:text-white/60'}`}
            title="Split View"
          >
            <div className="flex gap-0.5">
              <div className="w-1.5 h-3 border border-current rounded-[1px]" />
              <div className="w-1.5 h-3 border border-current rounded-[1px]" />
            </div>
          </button>
          <button 
            onClick={() => setView('preview')}
            className={`p-1.5 rounded-md transition-all ${view === 'preview' ? 'bg-surface-bright text-primary shadow-sm' : 'text-white/40 hover:text-white/60'}`}
            title="Preview Mode"
          >
            <Eye size={16} />
          </button>
        </div>
      </div>

      {/* Editor Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Input Area */}
        {(view === 'edit' || view === 'split') && (
          <div className={`flex-1 h-full overflow-hidden relative ${view === 'split' ? 'border-r border-outline-variant/5' : ''}`}>
            <textarea
              value={currentNote.content}
              onChange={(e) => updateNote(currentNote.id, { content: e.target.value })}
              onKeyDown={handleKeyDown}
              className="w-full h-full p-8 bg-transparent text-white/80 font-mono text-sm resize-none outline-none custom-scrollbar"
              placeholder="Start writing in Markdown..."
              spellCheck={false}
            />

            <AnimatePresence>
              {showCommands && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-8 top-20 w-64 bg-surface-bright rounded-xl shadow-2xl border border-outline-variant/10 overflow-hidden z-50"
                >
                  <div className="p-2 text-[10px] font-bold text-white/20 uppercase tracking-widest border-b border-outline-variant/5">AI Commands</div>
                  <div className="p-1">
                    <button 
                      onClick={() => runCommand('grammar')}
                      className="w-full flex items-center gap-3 p-2 hover:bg-white/5 rounded-lg text-sm text-white/70 transition-colors"
                    >
                      <CheckCircle2 size={16} className="text-tertiary" />
                      <span>Fix Grammar</span>
                    </button>
                    <button 
                      onClick={() => runCommand('rewrite')}
                      className="w-full flex items-center gap-3 p-2 hover:bg-white/5 rounded-lg text-sm text-white/70 transition-colors"
                    >
                      <Wand2 size={16} className="text-tertiary" />
                      <span>Rewrite Content</span>
                    </button>
                    <button 
                      onClick={() => runCommand('summary')}
                      className="w-full flex items-center gap-3 p-2 hover:bg-white/5 rounded-lg text-sm text-white/70 transition-colors"
                    >
                      <MessageSquare size={16} className="text-tertiary" />
                      <span>Summarize</span>
                    </button>
                    <button 
                      onClick={() => runCommand('decision')}
                      className="w-full flex items-center gap-3 p-2 hover:bg-white/5 rounded-lg text-sm text-white/70 transition-colors"
                    >
                      <BrainCircuit size={16} className="text-primary" />
                      <span>Analyze Decisions</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Preview Area */}
        {(view === 'preview' || view === 'split') && (
          <div className="flex-1 h-full overflow-y-auto p-8 custom-scrollbar bg-surface-container-low/10">
            <div className="prose prose-invert prose-sm max-w-none markdown-body">
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]}
                components={{
                  code({node, inline, className, children, ...props}: any) {
                    const match = /language-(\w+)/.exec(className || '');
                    return !inline && match ? (
                      <SyntaxHighlighter
                        style={vscDarkPlus}
                        language={match[1]}
                        PreTag="div"
                        {...props}
                      >
                        {String(children).replace(/\n$/, '')}
                      </SyntaxHighlighter>
                    ) : (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    );
                  }
                }}
              >
                {currentNote.content || '*No content yet. Start typing to see the preview.*'}
              </ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

