import {Group, TextInput, Button, Alert} from '@mantine/core';
import useAuthStore from "../store/auth.js";
import {useForm} from "@mantine/form";
import { useMutation } from '@tanstack/react-query'
import { sendMessage } from '../api/request.js'

const MessageForm = ({channelId}) => {
    const token = useAuthStore((state) => state.token);
    const username = useAuthStore((state) => state.username);
    const form = useForm({
        initialValues: {
            body: '',
        },
    });
    const mutation = useMutation({
        mutationFn: (message) => sendMessage(token, message),
        onSuccess: () => {
            form.reset();
        },
    });
    const handleSubmit = (values) => {
        const body = values.body.trim();

        if (!body || mutation.isPending || !channelId) return;

        const message = {
            body,
            channelId,
            username,
        };
        mutation.mutate(message);
    };

    return (
        <form onSubmit={form.onSubmit(handleSubmit)}>
            {mutation.isError && (
                <Alert color="red">
                    Не удалось отправить сообщение. Попробуйте ещё раз.
                </Alert>
            )}
            <Group wrap="nowrap" gap="xs">
                <TextInput
                    flex={1} miw={0}
                    aria-label="Новое сообщение"
                    placeholder="Введите сообщение..."
                    disabled={mutation.isPending}
                    {...form.getInputProps('body')}
                />
                <Button type="submit" loading={mutation.isPending}>Отправить</Button>
            </Group>
        </form>
    );
};

export default MessageForm;