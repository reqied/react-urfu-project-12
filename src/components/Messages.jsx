import { ScrollArea, Text } from '@mantine/core';

const Messages = ({ messages }) => {
    return (
        <ScrollArea flex={1}>
            {messages.map(({ id, username, body }) => (
                <Text key={id}>
                    <b>{username}</b>: {body}
                </Text>
            ))}
        </ScrollArea>
    );
};

export default Messages;