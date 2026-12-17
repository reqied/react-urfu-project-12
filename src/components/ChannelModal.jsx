import { Alert, Button, Group, Modal, Text, TextInput } from '@mantine/core';
import { hasLength, useForm } from '@mantine/form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createChannel, removeChannel, renameChannel } from '../api/channels.js';
import { saveChannel, forgetChannel } from '../hooks/useChatEvents.js';
import useAuthStore from '../store/auth.js';
import useChatStore from '../store/chat.ts';

const titles = { add: 'Добавить канал', rename: 'Переименовать канал', remove: 'Удалить канал' };
const checkLength = hasLength({ min: 3, max: 20 }, 'От 3 до 20 символов');

export default function ChannelModal({ mode, channel, channels }) {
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
        const name = value.trim();
        const duplicate = channels.some((item) =>
          item.id !== channel?.id && item.name.toLowerCase() === name.toLowerCase());
        return checkLength(name) || (duplicate ? 'Должно быть уникальным' : null);
      },
    },
  });

  const mutation = useMutation({
    networkMode: 'always',
    retry: false,
    mutationFn: (name) => {
      if (mode === 'add') return createChannel(token, name);
      if (deleting) return removeChannel(token, channel.id);
      return renameChannel(token, channel.id, name);
    },
    onSuccess: (result) => {
      if (deleting) {
        forgetChannel(client, result.id);
        return;
      }
      saveChannel(client, result);
      if (mode === 'add') select(result.id);
      close();
    },
    onError: () => client.invalidateQueries({ queryKey: ['channels'] }),
  });

  const pending = mutation.isPending;
  const submit = form.onSubmit(({ name }) => {
    if (!pending) mutation.mutate(name.trim());
  });

  return (
    <Modal opened centered title={titles[mode]} onClose={() => !pending && close()}
      withCloseButton={!pending} closeOnEscape={!pending} closeOnClickOutside={!pending}>
      <form onSubmit={submit}>
        {deleting ? (
          <Text style={{ overflowWrap: 'anywhere' }}>
            Удалить канал «{channel.name}» и все его сообщения?
          </Text>
        ) : (
          <TextInput label="Имя канала" name="name" data-autofocus disabled={pending}
            onFocus={(event) => event.currentTarget.select()} {...form.getInputProps('name')} />
        )}
        {mutation.isError && <Alert color="red" mt="sm">Не удалось сохранить изменения. Повторите попытку.</Alert>}
        <Group justify="flex-end" mt="lg">
          <Button type="button" variant="default" disabled={pending} onClick={close}>Отменить</Button>
          <Button type="submit" data-autofocus={deleting || undefined}
            color={deleting ? 'red' : 'blue'} loading={pending}>
            {deleting ? 'Удалить' : 'Отправить'}
          </Button>
        </Group>
      </form>
    </Modal>
  );
}
