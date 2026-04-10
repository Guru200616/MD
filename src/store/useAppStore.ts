import { create } from 'zustand';
import { Note, User, Decision, Analytics } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface AppState {
  user: User | null;
  notes: Note[];
  currentNote: Note | null;
  decisions: Record<string, Decision>;
  analytics: Record<string, Analytics>;
  isSidebarOpen: boolean;
  isAIPanelOpen: boolean;
  isLoading: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  setNotes: (notes: Note[]) => void;
  setCurrentNote: (note: Note | null) => void;
  addNote: (title: string) => Note;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  toggleSidebar: () => void;
  toggleAIPanel: () => void;
  setLoading: (loading: boolean) => void;
  executeAIAction: (action: 'grammar' | 'rewrite' | 'summary' | 'decision') => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  user: null,
  notes: [],
  currentNote: null,
  decisions: {},
  analytics: {},
  isSidebarOpen: true,
  isAIPanelOpen: false,
  isLoading: false,

  setUser: (user) => set({ user }),
  setNotes: (notes) => set({ notes }),
  setCurrentNote: (currentNote) => set({ currentNote }),
  
  addNote: (title) => {
    const newNote: Note = {
      id: uuidv4(),
      userId: 'default-user', // Placeholder
      title,
      content: '',
      tags: [],
      language: 'en',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: 1,
    };
    set((state) => ({
      notes: [newNote, ...state.notes],
      currentNote: newNote,
    }));
    return newNote;
  },

  updateNote: (id, updates) => set((state) => ({
    notes: state.notes.map((n) => n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n),
    currentNote: state.currentNote?.id === id ? { ...state.currentNote, ...updates, updatedAt: new Date().toISOString() } : state.currentNote,
  })),

  deleteNote: (id) => set((state) => ({
    notes: state.notes.filter((n) => n.id !== id),
    currentNote: state.currentNote?.id === id ? null : state.currentNote,
  })),

  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  toggleAIPanel: () => set((state) => ({ isAIPanelOpen: !state.isAIPanelOpen })),
  setLoading: (isLoading) => set({ isLoading }),

  executeAIAction: async (action) => {
    const { currentNote, updateNote, setLoading } = get();
    if (!currentNote || !currentNote.content) return;

    setLoading(true);
    try {
      const { processAIAction } = await import('../services/geminiService');
      const response = await processAIAction(currentNote.content, action);
      
      if (action === 'decision' && response.metadata) {
        set((state) => ({
          decisions: {
            ...state.decisions,
            [currentNote.id]: {
              ...response.metadata,
              id: uuidv4(),
              noteId: currentNote.id,
              createdAt: new Date().toISOString()
            }
          }
        }));
      } else if (action === 'summary') {
        // Prepend summary to content or handle differently
        const newContent = `> **AI Summary:** ${response.content}\n\n${currentNote.content}`;
        updateNote(currentNote.id, { content: newContent });
      } else {
        // For grammar and rewrite, replace content
        updateNote(currentNote.id, { content: response.content });
      }
    } catch (error) {
      console.error("AI Action Failed:", error);
    } finally {
      setLoading(false);
    }
  }
}));
