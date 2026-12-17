import { create } from 'zustand';

type Dialog = { mode: 'add' } | { mode: 'rename' | 'remove'; id: string };

interface ChatState {
  currentChannelId: string | null;
  dialog: Dialog | null;
  setCurrentChannelId: (id: string | null) => void;
  openDialog: (dialog: Dialog) => void;
  closeDialog: () => void;
}

const useChatStore = create<ChatState>((set) => ({
  currentChannelId: null,
  dialog: null,
  setCurrentChannelId: (id) => set({ currentChannelId: id }),
  openDialog: (dialog) => set({ dialog }),
  closeDialog: () => set({ dialog: null }),
}));

export default useChatStore;
