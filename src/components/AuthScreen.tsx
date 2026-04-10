import { useState } from 'react';
import { motion } from 'motion/react';
import { useAppStore } from '../store/useAppStore';
import { Github, Linkedin, Mail, Sparkles, BrainCircuit, BarChart3, ArrowRight } from 'lucide-react';

export default function AuthScreen() {
  const { setUser } = useAppStore();
  const [isLogin, setIsLogin] = useState(true);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock auth
    setUser({
      id: 'user-123',
      email: 'rguru160706@gmail.com',
      name: 'Guru Rengarajan',
      createdAt: new Date().toISOString()
    });
  };

  return (
    <div className="min-h-screen w-full bg-surface flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-tertiary/10 blur-[120px] rounded-full" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        <div className="text-center mb-12">
          <motion.div 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="w-16 h-16 rounded-2xl bg-linear-to-br from-primary to-primary-container mx-auto mb-6 flex items-center justify-center text-surface text-3xl font-bold shadow-2xl shadow-primary/20"
          >
            M
          </motion.div>
          <h1 className="text-4xl font-bold tracking-tighter text-white mb-2">MarkdownOS X</h1>
          <p className="text-white/40 text-sm font-medium uppercase tracking-widest">Write smarter. Think clearer. Decide faster.</p>
        </div>

        <div className="bg-surface-container-low border border-outline-variant/5 rounded-3xl p-8 shadow-2xl">
          <form onSubmit={handleAuth} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Email Address</label>
              <input 
                type="email" 
                required
                placeholder="name@example.com"
                className="w-full input-field"
                defaultValue="rguru160706@gmail.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Password</label>
              <input 
                type="password" 
                required
                placeholder="••••••••"
                className="w-full input-field"
              />
            </div>

            <button type="submit" className="w-full btn-primary flex items-center justify-center gap-2 py-4">
              <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
              <ArrowRight size={18} />
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-outline-variant/5 text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-white/40 hover:text-primary transition-colors"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-12 flex flex-col items-center gap-6">
          <div className="flex items-center gap-6 text-white/20">
            <a href="https://github.com/Guru200616" target="_blank" className="hover:text-white transition-colors"><Github size={20} /></a>
            <a href="https://www.linkedin.com/in/guru-rengarajan-06231a306" target="_blank" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="mailto:rguru160706@gmail.com" className="hover:text-white transition-colors"><Mail size={20} /></a>
          </div>
          <div className="text-[10px] text-white/20 font-bold uppercase tracking-[0.2em]">Built by Guru Rengarajan</div>
        </div>
      </motion.div>

      {/* Feature Cards (Desktop Only) */}
      <div className="hidden lg:grid grid-cols-3 gap-6 absolute bottom-12 left-12 right-12">
        <div className="p-6 rounded-2xl bg-surface-container/30 backdrop-blur-md border border-outline-variant/5">
          <Sparkles className="text-tertiary mb-4" size={24} />
          <h3 className="text-sm font-bold text-white mb-2">AI Writing Assistant</h3>
          <p className="text-xs text-white/40 leading-relaxed">Grammar correction, professional rewriting, and intelligent summarization.</p>
        </div>
        <div className="p-6 rounded-2xl bg-surface-container/30 backdrop-blur-md border border-outline-variant/5">
          <BrainCircuit className="text-primary mb-4" size={24} />
          <h3 className="text-sm font-bold text-white mb-2">Decionyx Engine</h3>
          <p className="text-xs text-white/40 leading-relaxed">Extract structured decisions with risk analysis and confidence scores.</p>
        </div>
        <div className="p-6 rounded-2xl bg-surface-container/30 backdrop-blur-md border border-outline-variant/5">
          <BarChart3 className="text-white mb-4" size={24} />
          <h3 className="text-sm font-bold text-white mb-2">InsightIQ Analytics</h3>
          <p className="text-xs text-white/40 leading-relaxed">Track writing patterns, productivity, and key knowledge insights.</p>
        </div>
      </div>
    </div>
  );
}
