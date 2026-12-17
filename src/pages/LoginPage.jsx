import { useTranslation } from 'react-i18next';
import { authErrorKey } from '../locales/authErrorKey.js';
import { useForm } from '@mantine/form';
import {Container, Title, Stack, TextInput, PasswordInput, Button, Alert, Anchor, Text} from '@mantine/core'
import useAuthStore from "../store/auth.js";
import { useState } from 'react'
import {loginUser} from "../api/auth.js";
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom';


const LoginPage = () => {
  const { t } = useTranslation();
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
            setError(authErrorKey(error));
        } finally {
            setLoading(false)
        }
    }

    return (
        <Container size='xs'>
            <Title order={1}>
                {t('auth.login')}
            </Title>
            <form onSubmit={form.onSubmit(handleSubmit)}>
                <Stack>
                    {error && (
                        <Alert color="red">{t(error)}</Alert>
                    )}
                    <TextInput
                        label={t('auth.nick')}
                        name="username"
                        autoComplete="username"
                        required
                        withAsterisk={false}
                        key={form.key('username')}
                        {...form.getInputProps('username')}
                    />
                    <PasswordInput visibilityToggleButtonProps={{ 'aria-label': t('auth.toggle') }}
                        label={t('auth.password')}
                        name="password"
                        autoComplete="current-password"
                        withAsterisk={false}
                        required
                        key={form.key('password')}
                        {...form.getInputProps('password')}
                    />
                    <Button type="submit" loading={loading}>{t('auth.login')}</Button>
                    <Text ta="center">
                        {t('auth.noAccount')}{' '}
                        <Anchor component={Link} to="/signup">
                            {t('auth.signup')}
                        </Anchor>
                    </Text>
                </Stack>
            </form>
        </Container>
    );
};

export default LoginPage;