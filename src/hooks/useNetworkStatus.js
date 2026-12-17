import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { notifications } from '@mantine/notifications';

const useNetworkStatus = () => {
    const { t } = useTranslation();

    useEffect(() => {
        const handleOffline = () => {
            notifications.show({
                id: 'network-error',
                color: 'red',
                message: t('notifications.networkError'),
                autoClose: false,
            });
        };

        const handleOnline = () => {
            notifications.hide('network-error');

            notifications.show({
                color: 'green',
                message: t('notifications.networkRestored'),
            });
        };

        if (!navigator.onLine) {
            handleOffline();
        }

        window.addEventListener('offline', handleOffline);
        window.addEventListener('online', handleOnline);

        return () => {
            window.removeEventListener('offline', handleOffline);
            window.removeEventListener('online', handleOnline);
        };
    }, [t]);
};

export default useNetworkStatus;