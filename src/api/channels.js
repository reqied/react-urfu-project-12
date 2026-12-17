async function changeChannel(token, method, id, name) {
  const path = id == null ? '/api/v1/channels' : `/api/v1/channels/${encodeURIComponent(id)}`;
  const response = await fetch(path, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(name !== undefined && { 'Content-Type': 'application/json' }),
    },
    body: name === undefined ? undefined : JSON.stringify({ name }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

export const createChannel = (token, name) => changeChannel(token, 'POST', null, name);
export const renameChannel = (token, id, name) => changeChannel(token, 'PATCH', id, name);
export const removeChannel = (token, id) => changeChannel(token, 'DELETE', id);
