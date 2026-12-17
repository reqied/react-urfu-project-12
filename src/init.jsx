import { createInstance } from 'i18next';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import { BrowserRouter } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';
import { Notifications, notifications } from '@mantine/notifications';
import {
  QueryClient,
  QueryClientProvider,
  QueryCache,
} from '@tanstack/react-query';
import useAuthStore from './store/auth.js';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import useChatStore from './store/chat.ts';

import App from './App.jsx';
import ru from './locales/ru.js';

export default async function init(socket) {
  useChatStore.setState(useChatStore.getInitialState());
  const i18n = createInstance();

  await i18n.use(initReactI18next).init({
    resources: { ru: { translation: ru } },
    lng: 'ru',
    fallbackLng: 'ru',
    interpolation: { escapeValue: false },
  });
  const storage = useAuthStore.persist.getOptions().storage;
  const savedAuth = await storage.getItem('auth');

  if (savedAuth?.state?.token) {
    await useAuthStore.persist.rehydrate();
  } else {
    useAuthStore.getState().logOut();
  }
  const client = new QueryClient({
    queryCache: new QueryCache({
      onError: () => {
        if (!navigator.onLine) return;

        notifications.show({
          id: 'loading-error',
          color: 'red',
          message: i18n.t('notifications.loadingError'),
        });
      },
    }),
  });

  document.documentElement.lang = i18n.language;
  document.title = i18n.t('common.brand');

  return (
      <I18nextProvider i18n={i18n}>
        <QueryClientProvider client={client}>
          <MantineProvider>
            <Notifications position="top-right" autoClose={3000} />
            <BrowserRouter>
              <App socket={socket} />
            </BrowserRouter>
          </MantineProvider>
        </QueryClientProvider>
      </I18nextProvider>
  );
}