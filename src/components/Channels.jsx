import { Stack, Title, ScrollArea, NavLink } from '@mantine/core';
import useChatStore from '../store/chat.ts';

const Channels = ({ channels, currentChannelId }) => {
    const setCurrentChannelId = useChatStore(
        (state) => state.setCurrentChannelId
    );

    return (
        <Stack w={220} p="md" gap="xs">
            <Title order={4}>Каналы</Title>
            <ScrollArea>
                {channels.map(({ id, name }) => (
                    <NavLink
                        key={id}
                        component="button"
                        label={`# ${name}`}
                        active={id === currentChannelId}
                        onClick={() => setCurrentChannelId(id)}
                    />
                ))}
            </ScrollArea>
        </Stack>
    );
};

export default Channels;