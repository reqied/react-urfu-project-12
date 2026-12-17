import { useForm, hasLength, matchesField, isNotEmpty } from '@mantine/form';
import {
    Container,
    Title,
    Stack,
    TextInput,
    PasswordInput,
    Button,
    Alert,
    Anchor,
    Text,
} from '@mantine/core';
import { useMutation } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';

import useAuthStore from '../store/auth.js';
import { signupUser } from '../api/auth.js';

const SignupPage = () => {
    const navigate = useNavigate();
    const logIn = useAuthStore((state) => state.logIn);

    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            username: '',
            password: '',
            confirmPassword: '',
        },
        validate: {
            username: (value) =>
                isNotEmpty('Обязательное поле')(value.trim()) ||
                hasLength(
                    { min: 3, max: 20 },
                    'От 3 до 20 символов',
                )(value.trim()),

            password: (value) =>
                isNotEmpty('Обязательное поле')(value) ||
                (value.length < 6 ? 'Не менее 6 символов' : null),

            confirmPassword: (value, values) =>
                isNotEmpty('Обязательное поле')(value) ||
                matchesField(
                    'password',
                    'Пароли должны совпадать',
                )(value, values),
        },
    });

    const mutation = useMutation({
        mutationFn: signupUser,
        retry: false,
        onSuccess: (data) => {
            logIn(data);
            navigate('/', { replace: true });
        },
    });

    const handleSubmit = (values) => {
        if (mutation.isPending) return;

        mutation.mutate({
            username: values.username.trim(),
            password: values.password,
        });
    };

    return (
        <Container size="xs" mt="xl">
            <Title order={1} mb="md">
                Регистрация
            </Title>

            <form onSubmit={form.onSubmit(handleSubmit)} noValidate>
                <Stack>
                    {mutation.isError && (
                        <Alert color="red">
                            {mutation.error instanceof TypeError ||
                            mutation.error.name === 'TimeoutError'
                                ? 'Ошибка соединения с сервером'
                                : mutation.error.message}
                        </Alert>
                    )}

                    <TextInput
                        label="Имя пользователя"
                        name="username"
                        autoComplete="username"
                        required
                        autoFocus
                        disabled={mutation.isPending}
                        key={form.key('username')}
                        {...form.getInputProps('username')}
                    />

                    <PasswordInput
                        label="Пароль"
                        name="password"
                        autoComplete="new-password"
                        required
                        disabled={mutation.isPending}
                        key={form.key('password')}
                        {...form.getInputProps('password')}
                    />

                    <PasswordInput
                        label="Подтвердите пароль"
                        name="confirmPassword"
                        autoComplete="new-password"
                        required
                        disabled={mutation.isPending}
                        key={form.key('confirmPassword')}
                        {...form.getInputProps('confirmPassword')}
                    />

                    <Button type="submit" loading={mutation.isPending}>
                        Зарегистрироваться
                    </Button>

                    <Text ta="center">
                        Уже есть аккаунт?{' '}
                        <Anchor component={Link} to="/login">
                            Войти
                        </Anchor>
                    </Text>
                </Stack>
            </form>
        </Container>
    );
};

export default SignupPage;