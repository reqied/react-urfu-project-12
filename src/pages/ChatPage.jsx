import { useQuery } from '@tanstack/react-query';
import { Navigate } from 'react-router-dom';
import { Flex, Stack, Title, Alert, Loader } from '@mantine/core';

import useAuthStore from '../store/auth.js';
import useChatStore from '../store/chat.ts';
import { getChannels, getMessages } from '../api/request.js';

import Channels from '../components/Channels.jsx';
import Messages from '../components/Messages.jsx';
import MessageForm from '../components/MessageForm.jsx';

const ChatPage = () => {
    const token = useAuthStore((state) => state.token);
    const currentChannelId = useChatStore((state) => state.currentChannelId);

    const {
        data: channels = [],
        isLoading: isChannelsLoading,
        isError: isChannelsError,
    } = useQuery({
        queryKey: ['channels'],
        queryFn: () => getChannels(token),
        enabled: Boolean(token),
    });

    const {
        data: messages = [],
        isLoading: isMessagesLoading,
        isError: isMessagesError,
    } = useQuery({
        queryKey: ['messages'],
        queryFn: () => getMessages(token),
        enabled: Boolean(token),
    });

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (isChannelsError || isMessagesError) {
        return <Alert color="red">Не удалось загрузить данные</Alert>;
    }

    if (isChannelsLoading || isMessagesLoading) {
        return <Loader m="xl" />;
    }

    const currentChannel =
        channels.find(({ id }) => id === currentChannelId) ?? channels[0];

    const messagesFiltered = messages.filter(
        ({ channelId }) => channelId === currentChannel?.id
    );

    return (
        <Flex h="100dvh">
            <Channels
                channels={channels}
                currentChannelId={currentChannel?.id}
            />

            <Stack flex={1} p="md" miw={0}>
                <Title order={4}># {currentChannel?.name}</Title>
                <Messages messages={messagesFiltered} />
                <MessageForm />
            </Stack>
        </Flex>
    );
};

export default ChatPage;