import { useState } from 'react';
import { motion } from 'motion/react';
import { useAppStore } from '../../store/useAppStore';
import { 
  Sparkles, 
  Wand2, 
  MessageSquare, 
  CheckCircle2, 
  AlertCircle,
  ChevronRight,
  BrainCircuit,
  BarChart3,
  History
} from 'lucide-react';

export default function AIPanel() {
  const { currentNote, isLoading, executeAIAction, decisions } = useAppStore();
  const [activeTab, setActiveTab] = useState<'ai' | 'decision' | 'analytics'>('ai');

  const currentDecision = currentNote ? decisions[currentNote.id] : null;

  const aiTools = [
    { id: 'grammar', name: 'Fix Grammar', icon: CheckCircle2, description: 'Correct spelling and syntax errors' },
    { id: 'rewrite', name: 'Rewrite', icon: Wand2, description: 'Improve flow and professional tone' },
    { id: 'summary', name: 'Summarize', icon: MessageSquare, description: 'Generate a concise summary' },
  ] as const;

  return (
    <div className="flex flex-col h-full relative">
      {isLoading && (
        <div className="absolute inset-0 bg-surface/40 backdrop-blur-[2px] z-50 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 border-2 border-tertiary border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-bold text-tertiary uppercase tracking-widest animate-pulse">Processing...</span>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-outline-variant/5 bg-surface-container/50">
        <button 
          onClick={() => setActiveTab('ai')}
          className={`flex-1 flex flex-col items-center gap-1 py-3 transition-all ${activeTab === 'ai' ? 'text-tertiary border-b-2 border-tertiary' : 'text-white/30 hover:text-white/50'}`}
        >
          <Sparkles size={18} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Assistant</span>
        </button>
        <button 
          onClick={() => setActiveTab('decision')}
          className={`flex-1 flex flex-col items-center gap-1 py-3 transition-all ${activeTab === 'decision' ? 'text-primary border-b-2 border-primary' : 'text-white/30 hover:text-white/50'}`}
        >
          <BrainCircuit size={18} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Decionyx</span>
        </button>
        <button 
          onClick={() => setActiveTab('analytics')}
          className={`flex-1 flex flex-col items-center gap-1 py-3 transition-all ${activeTab === 'analytics' ? 'text-white border-b-2 border-white' : 'text-white/30 hover:text-white/50'}`}
        >
          <BarChart3 size={18} />
          <span className="text-[10px] font-bold uppercase tracking-widest">InsightIQ</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
        {activeTab === 'ai' && (
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest flex items-center gap-2">
                <Wand2 size={14} /> Writing Tools
              </h3>
              <div className="grid gap-3">
                {aiTools.map((tool) => (
                  <button
                    key={tool.id}
                    onClick={() => executeAIAction(tool.id)}
                    disabled={isLoading || !currentNote?.content}
                    className="group flex items-center justify-between p-4 rounded-2xl bg-surface-container hover:bg-surface-bright disabled:opacity-50 disabled:cursor-not-allowed transition-all text-left border border-transparent hover:border-tertiary/20"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2.5 rounded-xl bg-surface-container-highest text-tertiary group-hover:scale-110 transition-transform">
                        <tool.icon size={20} />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white/90">{tool.name}</div>
                        <div className="text-xs text-white/40">{tool.description}</div>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-white/20 group-hover:text-tertiary transition-colors" />
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-linear-to-br from-surface-container to-surface-container-low border border-outline-variant/5">
              <div className="flex items-center gap-2 mb-3 text-tertiary">
                <Sparkles size={16} />
                <span className="text-sm font-bold">AI Context</span>
              </div>
              <p className="text-xs text-white/40 leading-relaxed">
                MarkdownOS X is currently analyzing your note. 
                Select a tool above to enhance your writing.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'decision' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-linear-to-br from-primary/10 to-transparent border border-primary/20">
              <h3 className="text-lg font-bold text-white mb-2">Decionyx Engine</h3>
              <p className="text-sm text-white/60 mb-6">Extract structured decisions and analyze risks from your current note.</p>
              <button 
                onClick={() => executeAIAction('decision')}
                disabled={isLoading || !currentNote?.content}
                className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <BrainCircuit size={18} />
                <span>Analyze Decisions</span>
              </button>
            </div>

            {currentDecision && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest">Confidence Score</h4>
                    <span className="text-xs font-mono text-primary">{(currentDecision.confidence * 100).toFixed(1)}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary transition-all duration-1000" 
                      style={{ width: `${currentDecision.confidence * 100}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest">Pros</h4>
                  <div className="space-y-2">
                    {currentDecision.pros.map((pro, i) => (
                      <div key={i} className="flex gap-2 text-sm text-white/70">
                        <span className="text-green-400 font-bold">+</span>
                        <span>{pro}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest">Cons</h4>
                  <div className="space-y-2">
                    {currentDecision.cons.map((con, i) => (
                      <div key={i} className="flex gap-2 text-sm text-white/70">
                        <span className="text-red-400 font-bold">-</span>
                        <span>{con}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-surface-container border border-outline-variant/5">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle size={14} className={currentDecision.riskLevel === 'high' ? 'text-red-400' : 'text-primary'} />
                    <span className="text-xs font-bold uppercase tracking-widest">Risk Level: {currentDecision.riskLevel}</span>
                  </div>
                  <div className="space-y-2">
                    {currentDecision.actionSuggestions.map((action, i) => (
                      <div key={i} className="text-xs text-white/50 flex gap-2">
                        <ChevronRight size={12} className="shrink-0 mt-0.5" />
                        <span>{action}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            {currentNote ? (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-surface-container border border-outline-variant/5">
                    <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">Words</div>
                    <div className="text-2xl font-bold text-white">{currentNote.content.split(/\s+/).filter(Boolean).length}</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-surface-container border border-outline-variant/5">
                    <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">Read Time</div>
                    <div className="text-2xl font-bold text-white">{Math.ceil(currentNote.content.split(/\s+/).filter(Boolean).length / 200)}m</div>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-surface-container border border-outline-variant/5">
                  <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <BarChart3 size={14} /> InsightIQ Dashboard
                  </h4>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-white/60">Productivity Score</span>
                        <span className="text-white font-bold">
                          {Math.min(100, Math.floor((currentNote.content.length / 1000) * 100))}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-linear-to-r from-primary to-primary-container transition-all duration-1000" 
                          style={{ width: `${Math.min(100, (currentNote.content.length / 1000) * 100)}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h5 className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Top Keywords</h5>
                      <div className="flex flex-wrap gap-2">
                        {currentNote.content.split(/\s+/)
                          .filter(w => w.length > 4)
                          .slice(0, 5)
                          .map((word, i) => (
                            <span key={i} className="px-2 py-1 rounded-md bg-white/5 text-[10px] text-white/60 border border-white/5">
                              {word.toLowerCase().replace(/[^a-z0-9]/g, '')}
                            </span>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-sm text-white/20">Select a note to view analytics</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
