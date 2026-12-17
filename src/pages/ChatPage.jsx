import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { Navigate } from 'react-router-dom';
import { Stack, Title, Alert, Loader } from '@mantine/core';
import useAuthStore from '../store/auth.js';
import useChatStore from '../store/chat.ts';
import { getChannels, getMessages } from '../api/request.js';
import useChatEvents from '../hooks/useChatEvents.js';
import Channels from '../components/Channels.jsx';
import Messages from '../components/Messages.jsx';
import MessageForm from '../components/MessageForm.jsx';

export default function ChatPage({ socket }) {
  const { t } = useTranslation();
  const token = useAuthStore((state) => state.token);
  const currentChannelId = useChatStore((state) => state.currentChannelId);
  useChatEvents(socket, token);

  const channelsQuery = useQuery({
    queryKey: ['channels'],
    queryFn: () => getChannels(token),
    enabled: Boolean(token),
  });
  const messagesQuery = useQuery({
    queryKey: ['messages'],
    queryFn: () => getMessages(token),
    enabled: Boolean(token),
  });

  if (!token) return <Navigate to="/login" replace />;
  if (channelsQuery.isLoading || messagesQuery.isLoading) return <Loader aria-label={t('common.loading')} m="xl" />;
  if (!channelsQuery.data || !messagesQuery.data) {
    return <Alert color="red">{t('errors.load')}</Alert>;
  }

  const channels = channelsQuery.data;
  const current = channels.find(({ id }) => id === currentChannelId)
    ?? channels.find(({ name }) => name === 'general') ?? channels[0];
  const messages = messagesQuery.data.filter(({ channelId }) => channelId === current?.id);

  return (
    <main className="chat-layout">
      <Channels channels={channels} currentChannelId={current?.id} />
      <Stack p="md" miw={0} mih={0}>
        {current && <>
          <Title order={4} className="channel-name">{t('channels.caption', { name: current.name })}</Title>
          <Messages key={current.id} messages={messages} />
          <MessageForm channelId={current.id} />
        </>}
      </Stack>
    </main>
  );
}
