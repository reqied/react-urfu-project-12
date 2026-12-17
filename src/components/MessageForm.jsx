import { Group, TextInput, Button } from '@mantine/core';

const MessageForm = () => {
    return (
        <form onSubmit={(event) => event.preventDefault()}>
            <Group>
                <TextInput
                    flex={1}
                    aria-label="Новое сообщение"
                    placeholder="Введите сообщение..."
                />
                <Button type="submit">Отправить</Button>
            </Group>
        </form>
    );
};

export default MessageForm;