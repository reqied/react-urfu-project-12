import { useTranslation } from 'react-i18next';
import { Alert, Button, Group, Modal, Text, TextInput } from '@mantine/core';
import { hasLength, useForm } from '@mantine/form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createChannel, removeChannel, renameChannel } from '../api/channels.js';
import { saveChannel, forgetChannel } from '../hooks/useChatEvents.js';
import useAuthStore from '../store/auth.js';
import useChatStore from '../store/chat.ts';
import { notifications } from '@mantine/notifications';
import { cleanText } from '../profaniti.js';

const successMessages = {
  add: 'notifications.channelCreated',
  rename: 'notifications.channelRenamed',
  remove: 'notifications.channelRemoved',
};

export default function ChannelModal({ mode, channel, channels }) {
  const { t } = useTranslation();
  const token = useAuthStore((state) => state.token);
  const close = useChatStore((state) => state.closeDialog);
  const select = useChatStore((state) => state.setCurrentChannelId);
  const client = useQueryClient();
  const deleting = mode === 'remove';
  const form = useForm({
    initialValues: { name: channel?.name ?? '' },
    validate: {
      name: (value) => {
        if (deleting) return null;
        const name = cleanText(value.trim());
        const duplicate = channels.some((item) =>
          item.id !== channel?.id && item.name.toLowerCase() === name.toLowerCase());
        return hasLength({ min: 3, max: 20 }, t('validation.length'))(name) || (duplicate ? t('validation.unique') : null);
      },
    },
  });

  const mutation = useMutation({
    networkMode: 'always',
    retry: false,

    mutationFn: (name) => {
      if (mode === 'add') {
        return createChannel(token, name);
      }

      if (deleting) {
        return removeChannel(token, channel.id);
      }

      return renameChannel(token, channel.id, name);
    },

    onSuccess: (result) => {
      notifications.show({
        color: 'green',
        message: t(successMessages[mode]),
      });

      if (deleting) {
        forgetChannel(client, result.id);
        return;
      }

      saveChannel(client, result);

      if (mode === 'add') {
        select(result.id);
      }

      close();
    },

    onError: () => {
      notifications.show({
        color: 'red',
        message: t('notifications.channelError'),
      });

      client.invalidateQueries({
        queryKey: ['channels'],
      });
    },
  });

  const pending = mutation.isPending;
  const submit = form.onSubmit(({ name }) => {
    if (!pending) mutation.mutate(cleanText(name.trim()));
  });

  return (
    <Modal opened centered title={t(`channels.${mode}`)} closeButtonProps={{ 'aria-label': t('common.close') }} onClose={() => !pending && close()}
      withCloseButton={!pending} closeOnEscape={!pending} closeOnClickOutside={!pending}>
      <form onSubmit={submit}>
        {deleting ? (
          <Text style={{ overflowWrap: 'anywhere' }}>
            {t('channels.confirm', { name: channel.name })}
          </Text>
        ) : (
          <TextInput label={t('channels.name')} name="name" data-autofocus disabled={pending}
            onFocus={(event) => event.currentTarget.select()} {...form.getInputProps('name')} />
        )}
        {mutation.isError && (
            <Alert color="red" mt="sm">
              {t('errors.save')}
            </Alert>
        )}
        <Group justify="flex-end" mt="lg">
          <Button type="button" variant="default" disabled={pending} onClick={close}>{t('common.cancel')}</Button>
          <Button type="submit" data-autofocus={deleting || undefined}
            color={deleting ? 'red' : 'blue'} loading={pending}>
            {deleting ? t('channels.delete') : t('common.send')}
          </Button>
        </Group>
      </form>
    </Modal>
  );
}
