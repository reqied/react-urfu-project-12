import { useForm } from '@mantine/form';
import {Container, Title, Stack, TextInput, PasswordInput, Button, Alert, Anchor} from '@mantine/core'
import useAuthStore from "../store/auth.js";
import { useState } from 'react'
import {loginUser} from "../api/auth.js";
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom';


const LoginPage = () => {
    const navigate = useNavigate();
    const logIn = useAuthStore((state) => state.logIn);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            username: '',
            password: '',
        },
    });
    const handleSubmit = async (v) => {
        setError(null);
        setLoading(true);
        try {
            const data = await loginUser(v);
            logIn(data);
            navigate('/', {replace: true});
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false)
        }
    }

    return (
        <Container size='xs'>
            <Title order={1}>
                Войти
            </Title>
            <form onSubmit={form.onSubmit(handleSubmit)}>
                <Stack>
                    {error && (
                        <Alert color="red">{error}</Alert>
                    )}
                    <TextInput
                        label="Ваш ник"
                        name="username"
                        autoComplete="username"
                        required
                        key={form.key('username')}
                        {...form.getInputProps('username')}
                    />
                    <PasswordInput
                        label="Пароль"
                        name="password"
                        autoComplete="current-password"
                        required
                        key={form.key('password')}
                        {...form.getInputProps('password')}
                    />
                    <Button type="submit" loading={loading}>Войти</Button>
                    <Text ta="center">
                        Нет аккаунта?{' '}
                        <Anchor component={Link} to="/signup">
                            Регистрация
                        </Anchor>
                    </Text>
                </Stack>
            </form>
        </Container>
    );
};

export default LoginPage;