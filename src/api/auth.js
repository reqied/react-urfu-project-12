const authRequest = async (path, values) => {
    const response = await fetch(`/api/v1/${path}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
        const error = new Error(`HTTP ${response.status}`);
        error.status = response.status;
        throw error;
    }

    return response.json();
};

export const loginUser = (values) => authRequest('login', values);

export const signupUser = (values) => authRequest('signup', values);