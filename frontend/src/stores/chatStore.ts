import { create } from 'zustand';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface Chat {
  id: string;
  title: string;
  model: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}

interface ChatStore {
  chats: Chat[];
  currentChat: Chat | null;
  loading: boolean;
  error: string | null;
  
  setChats: (chats: Chat[]) => void;
  setCurrentChat: (chat: Chat) => void;
  addMessage: (message: ChatMessage) => void;
  createChat: (title: string, model: string) => void;
  deleteChat: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useChatStore = create<ChatStore>((set) => ({
  chats: [],
  currentChat: null,
  loading: false,
  error: null,
  
  setChats: (chats) => set({ chats }),
  setCurrentChat: (chat) => set({ currentChat: chat }),
  addMessage: (message) => 
    set((state) => ({
      currentChat: state.currentChat 
        ? { ...state.currentChat, messages: [...state.currentChat.messages, message] }
        : null,
    })),
  createChat: (title, model) => {
    const newChat: Chat = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      model,
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    set((state) => ({ chats: [...state.chats, newChat] }));
  },
  deleteChat: (id) =>
    set((state) => ({
      chats: state.chats.filter((chat) => chat.id !== id),
      currentChat: state.currentChat?.id === id ? null : state.currentChat,
    })),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));
