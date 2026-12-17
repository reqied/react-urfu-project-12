import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import useChatStore from '../store/chat.ts';
import { addMessage } from '../api/request.js';

export function saveChannel(client, channel) {
  client.setQueryData(['channels'], (items = []) => {
    const exists = items.some(({ id }) => id === channel.id);
    return exists
      ? items.map((item) => item.id === channel.id ? channel : item)
      : [...items, channel];
  });
}

export function forgetChannel(client, id) {
  client.setQueryData(['channels'], (items) => items?.filter((item) => item.id !== id));
  client.setQueryData(['messages'], (items) => items?.filter((item) => item.channelId !== id));
  const state = useChatStore.getState();
  if (state.currentChannelId === id) state.setCurrentChannelId(null);
  if (state.dialog?.id === id) state.closeDialog();
}

export default function useChatEvents(socket, token) {
  const client = useQueryClient();

  useEffect(() => {
    if (!token) return;
    const sync = () => {
      client.invalidateQueries({ queryKey: ['channels'] });
      client.invalidateQueries({ queryKey: ['messages'] });
    };
    const update = (channel) => saveChannel(client, channel);
    const remove = ({ id }) => forgetChannel(client, id);
    const receive = (message) => {
      client.setQueryData(['messages'], (items = []) => addMessage(items, message));
    };
    socket.on('connect', sync);
    socket.on('newMessage', receive);
    socket.on('newChannel', update);
    socket.on('renameChannel', update);
    socket.on('removeChannel', remove);
    return () => {
      socket.off('connect', sync);
      socket.off('newMessage', receive);
      socket.off('newChannel', update);
      socket.off('renameChannel', update);
      socket.off('removeChannel', remove);
    };
  }, [socket, token, client]);
}
