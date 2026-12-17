const authRequest = async (path, values) => {
    const response = await fetch(`/api/v1/${path}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(10000),
    });

    if (response.status === 401) {
        throw new Error('Неверные имя пользователя или пароль');
    }

    if (response.status === 409) {
        throw new Error('Такой пользователь уже существует');
    }

    if (!response.ok) {
        throw new Error('Не удалось выполнить запрос');
    }

    return response.json();
};

export const loginUser = (values) => authRequest('login', values);

export const signupUser = (values) => authRequest('signup', values);