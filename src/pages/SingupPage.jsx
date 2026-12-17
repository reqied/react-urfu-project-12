import { useTranslation } from 'react-i18next';
import { authErrorKey } from '../locales/authErrorKey.js';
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
  const { t } = useTranslation();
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
                isNotEmpty(t('validation.required'))(value.trim()) ||
                hasLength(
                    { min: 3, max: 20 },
                    t('validation.length'),
                )(value.trim()),

            password: (value) =>
                isNotEmpty(t('validation.required'))(value) ||
                (value.length < 6 ? t('validation.password') : null),

            confirmPassword: (value, values) =>
                isNotEmpty(t('validation.required'))(value) ||
                matchesField(
                    'password',
                    t('validation.match'),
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
                {t('auth.signup')}
            </Title>

            <form onSubmit={form.onSubmit(handleSubmit)} noValidate>
                <Stack>
                    {mutation.isError && (
                        <Alert color="red">
                            {t(authErrorKey(mutation.error))}
                        </Alert>
                    )}

                    <TextInput
                        label={t('auth.username')}
                        name="username"
                        autoComplete="username"
                        required
                        autoFocus
                        disabled={mutation.isPending}
                        withAsterisk={false}
                        key={form.key('username')}
                        {...form.getInputProps('username')}
                    />

                    <PasswordInput visibilityToggleButtonProps={{ 'aria-label': t('auth.toggle') }}
                        label={t('auth.password')}
                        name="password"
                        autoComplete="new-password"
                        required
                        withAsterisk={false}
                        disabled={mutation.isPending}
                        key={form.key('password')}
                        {...form.getInputProps('password')}
                    />

                    <PasswordInput visibilityToggleButtonProps={{ 'aria-label': t('auth.toggle') }}
                        label={t('auth.confirm')}
                        name="confirmPassword"
                        autoComplete="new-password"
                        required
                        disabled={mutation.isPending}
                        withAsterisk={false}
                        key={form.key('confirmPassword')}
                        {...form.getInputProps('confirmPassword')}
                    />

                    <Button type="submit" loading={mutation.isPending}>
                        {t('auth.register')}
                    </Button>

                    <Text ta="center">
                        {t('auth.hasAccount')}{' '}
                        <Anchor component={Link} to="/login">
                            {t('auth.login')}
                        </Anchor>
                    </Text>
                </Stack>
            </form>
        </Container>
    );
};

export default SignupPage;