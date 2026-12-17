import { useTranslation } from 'react-i18next';
import {Group, TextInput, Button, Alert} from '@mantine/core';
import useAuthStore from "../store/auth.js";
import {useForm} from "@mantine/form";
import { useMutation } from '@tanstack/react-query'
import { sendMessage } from '../api/request.js'
import { notifications } from '@mantine/notifications';
import { cleanText } from '../profaniti.js';

const MessageForm = ({channelId}) => {
  const { t } = useTranslation();
    const token = useAuthStore((state) => state.token);
    const username = useAuthStore((state) => state.username);
    const form = useForm({
        initialValues: {
            body: '',
        },
    });
    const mutation = useMutation({
        mutationFn: (message) => sendMessage(token, message),
        networkMode: 'always',
        retry: false,

        onSuccess: () => {
            form.reset();
        },

        onError: () => {
            notifications.show({
                color: 'red',
                message: t('notifications.messageError'),
            });
        },
    });
    const handleSubmit = (values) => {
        const body = cleanText(values.body.trim());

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
                    {t('errors.send')}
                </Alert>
            )}
            <Group wrap="nowrap" gap="xs">
                <TextInput
                    flex={1} miw={0}
                    aria-label={t('chat.new')}
                    placeholder={t('chat.placeholder')}
                    disabled={mutation.isPending}
                    {...form.getInputProps('body')}
                />
                <Button type="submit" loading={mutation.isPending}>{t('common.send')}</Button>
            </Group>
        </form>
    );
};

export default MessageForm;