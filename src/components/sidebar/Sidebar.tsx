import { useAppStore } from '../../store/useAppStore';
import { Plus, Search, FileText, Trash2, Hash } from 'lucide-react';

export default function Sidebar() {
  const { notes, currentNote, setCurrentNote, addNote, deleteNote, user } = useAppStore();

  return (
    <div className="flex flex-col h-full p-4">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-linear-to-br from-primary to-primary-container flex items-center justify-center text-surface font-bold">
            M
          </div>
          <span className="font-bold text-white tracking-tight">MarkdownOS X</span>
        </div>
        <button 
          onClick={() => addNote('Untitled Note')}
          className="p-1.5 hover:bg-white/5 rounded-lg transition-colors text-white/40 hover:text-primary"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="relative mb-6">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" />
        <input 
          type="text" 
          placeholder="Search notes..." 
          className="w-full bg-surface-container rounded-xl pl-10 pr-4 py-2 text-sm outline-none focus:ring-1 focus:ring-primary/20 transition-all"
        />
      </div>

      <div className="flex-1 overflow-y-auto space-y-1 custom-scrollbar">
        <div className="text-[10px] uppercase tracking-widest text-white/20 font-bold mb-2 px-2">Recent Notes</div>
        {notes.map((note) => (
          <div 
            key={note.id}
            onClick={() => setCurrentNote(note)}
            className={`group flex items-center justify-between p-2 rounded-xl cursor-pointer transition-all ${
              currentNote?.id === note.id 
              ? 'bg-surface-container text-white' 
              : 'text-white/40 hover:bg-white/5 hover:text-white/60'
            }`}
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <FileText size={16} className={currentNote?.id === note.id ? 'text-primary' : ''} />
              <span className="text-sm truncate font-medium">{note.title}</span>
            </div>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                deleteNote(note.id);
              }}
              className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition-all"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-4 border-t border-outline-variant/5 space-y-4">
        <div className="flex items-center gap-3 p-2 text-white/40 hover:text-white/60 cursor-pointer transition-colors">
          <Hash size={16} />
          <span className="text-sm font-medium">Manage Tags</span>
        </div>
        
        <div className="flex items-center gap-3 p-2 bg-surface-container/50 rounded-2xl border border-outline-variant/5">
          <div className="w-8 h-8 rounded-full bg-surface-bright flex items-center justify-center text-[10px] font-bold text-primary">
            GR
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="text-xs font-bold text-white truncate">{user?.name || 'Guru Rengarajan'}</div>
            <div className="text-[10px] text-white/30 truncate">{user?.email || 'rguru@gmail.com'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
