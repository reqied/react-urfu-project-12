import { ActionIcon, Button, Group, Menu, Stack, Title } from '@mantine/core';
import useChatStore from '../store/chat.ts';
import ChannelModal from './ChannelModal.jsx';

export default function Channels({ channels, currentChannelId }) {
  const select = useChatStore((state) => state.setCurrentChannelId);
  const dialog = useChatStore((state) => state.dialog);
  const open = useChatStore((state) => state.openDialog);
  const target = channels.find(({ id }) => id === dialog?.id);

  return (
    <Stack className="channel-panel" gap="xs">
      <Group justify="space-between" wrap="nowrap" gap={4}>
        <Title order={4}>Каналы</Title>
        <ActionIcon aria-label="Добавить канал" variant="light" onClick={() => open({ mode: 'add' })}>
          +
        </ActionIcon>
      </Group>
      <nav className="channel-list" aria-label="Каналы">
        {channels.map(({ id, name, removable }) => (
          <Group key={id} wrap="nowrap" gap={2}>
            <Button variant={id === currentChannelId ? 'light' : 'subtle'}
              aria-pressed={id === currentChannelId} justify="flex-start" px="xs" flex={1} miw={0}
              onClick={() => select(id)}>
              <span className="channel-name" title={name}># {name}</span>
            </Button>
            {removable && (
              <Menu position="bottom-end" withinPortal>
                <Menu.Target>
                  <ActionIcon variant="subtle" color="gray" aria-label="Управление каналом" title={name}>
                    ⋮
                  </ActionIcon>
                </Menu.Target>
                <Menu.Dropdown>
                  <Menu.Item onClick={() => open({ mode: 'rename', id })}>Переименовать</Menu.Item>
                  <Menu.Item color="red" onClick={() => open({ mode: 'remove', id })}>Удалить</Menu.Item>
                </Menu.Dropdown>
              </Menu>
            )}
          </Group>
        ))}
      </nav>
      {dialog && (dialog.mode === 'add' || target?.removable) && (
        <ChannelModal key={dialog.mode + dialog.id} mode={dialog.mode} channel={target} channels={channels} />
      )}
    </Stack>
  );
}
