import { useTranslation } from 'react-i18next';
import { useEffect, useRef } from 'react';
import { Text } from '@mantine/core';
import { cleanText } from '../profaniti.js';


export default function Messages({ messages }) {
  const { t } = useTranslation();
  const list = useRef(null);
  useEffect(() => {
    list.current.scrollTop = list.current.scrollHeight;
  }, [messages.length]);

  return (
    <div ref={list} className="chat-history" role="log" aria-label={t('chat.messages')}>
      {messages.map(({ id, username, body }) => (
          <Text key={id}>
            <b>{username}</b>: <span>{cleanText(body)}</span>
          </Text>
      ))}
    </div>
  );
}
