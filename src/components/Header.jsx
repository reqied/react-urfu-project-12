import { useTranslation } from 'react-i18next';
import { Group, Button, Anchor, Paper } from '@mantine/core';
import { Link, useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';

import useAuthStore from '../store/auth.js';
import useChatStore from '../store/chat.ts';

const Header = () => {
  const { t } = useTranslation();
    const token = useAuthStore((state) => state.token);
    const logOut = useAuthStore((state) => state.logOut);

    const setCurrentChannelId = useChatStore(
        (state) => state.setCurrentChannelId,
    );

    const closeDialog = useChatStore((state) => state.closeDialog);

    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const handleLogout = () => {
        logOut();
        setCurrentChannelId(null);
        closeDialog();
        queryClient.clear();
        navigate('/login', { replace: true });
    };

    return (
        <Paper component="header" shadow="sm" radius={0} px="lg">
            <Group justify="space-between" h={64}>
                <Anchor
                    component={Link}
                    to="/"
                    fw={700}
                    size="xl"
                    c="inherit"
                    underline="never"
                >
                    {t('common.brand')}
                </Anchor>

                {token && (
                    <Button onClick={handleLogout}>
                        {t('auth.logout')}
                    </Button>
                )}
            </Group>
        </Paper>
    );
};

export default Header;