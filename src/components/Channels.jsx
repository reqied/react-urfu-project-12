import { useTranslation } from 'react-i18next';
import { ActionIcon, Button, Group, Menu, Stack, Title } from '@mantine/core';
import useChatStore from '../store/chat.ts';
import ChannelModal from './ChannelModal.jsx';

export default function Channels({ channels, currentChannelId }) {
  const { t } = useTranslation();
  const select = useChatStore((state) => state.setCurrentChannelId);
  const dialog = useChatStore((state) => state.dialog);
  const open = useChatStore((state) => state.openDialog);
  const target = channels.find(({ id }) => id === dialog?.id);

  return (
    <Stack className="channel-panel" gap="xs">
      <Group justify="space-between" wrap="nowrap" gap={4}>
        <Title order={4}>{t('channels.list')}</Title>
          <ActionIcon
              title={t('channels.add')}
              variant="light"
              onClick={() => open({ mode: 'add' })}
          >
              +
          </ActionIcon>
      </Group>
      <nav className="channel-list" aria-label={t('channels.list')}>
        {channels.map(({ id, name, removable }) => (
          <Group key={id} wrap="nowrap" gap={2}>
            <Button variant={id === currentChannelId ? 'light' : 'subtle'}
              aria-pressed={id === currentChannelId} justify="flex-start" px="xs" flex={1} miw={0}
              onClick={() => select(id)} aria-label={t('channels.caption', { name })}>
              <span className="channel-name channel-prefix" title={name}>{name}</span>

            </Button>
            {removable && (
              <Menu position="bottom-end" withinPortal>
                <Menu.Target>
                  <ActionIcon variant="subtle" color="gray" aria-label={t('channels.manage')} title={name}>
                    ⋮
                  </ActionIcon>
                </Menu.Target>
                <Menu.Dropdown>
                  <Menu.Item onClick={() => open({ mode: 'rename', id })}>{t('channels.edit')}</Menu.Item>
                  <Menu.Item color="red" onClick={() => open({ mode: 'remove', id })}>{t('channels.delete')}</Menu.Item>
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
