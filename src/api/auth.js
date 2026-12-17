export const loginUser = async (values) => {
    const response = await fetch(`api/v1/login`, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
    })
    if (response.status === 401) {
        throw new Error("Неверные имя пользователя или пароль");
    }
    if (!response.ok) {
        throw new Error('Ошибка авторизации');
    }
    return response.json();
}