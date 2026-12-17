import { create } from 'zustand';

const useChatStore = create(
    (set) => ({
    currentChannelId: null,
    setCurrentChannelId: (id) => set({currentChannelId: id}),
}));

export default useChatStore;