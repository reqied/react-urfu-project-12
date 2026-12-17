export function authErrorKey(error) {
  if (error.status === 401) return 'errors.credentials';
  if (error.status === 409) return 'errors.exists';
  if (error instanceof TypeError || error.name === 'TimeoutError') return 'errors.network';
  return 'errors.request';
}
