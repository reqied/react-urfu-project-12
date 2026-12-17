import { useEffect, useRef } from 'react';
import { Text } from '@mantine/core';

export default function Messages({ messages }) {
  const list = useRef(null);
  useEffect(() => {
    list.current.scrollTop = list.current.scrollHeight;
  }, [messages.length]);

  return (
    <div ref={list} className="chat-history" role="log" aria-label="Сообщения">
      {messages.map(({ id, username, body }) => (
        <Text key={id}><b>{username}</b>: {body}</Text>
      ))}
    </div>
  );
}
