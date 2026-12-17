import { useForm } from '@mantine/form';
import {Container, Title, Stack, TextInput, PasswordInput, Button} from '@mantine/core'

const LoginPage = () => {
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            username: '',
            password: '',
        },
    });
    const handleSubmit = () => {}

    return (
        <Container size='xs'>
            <Title order={1}>
                Войти
            </Title>
            <form onSubmit={form.onSubmit(handleSubmit)}>
                <Stack>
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
                    <Button type="submit">Войти</Button>
                </Stack>
            </form>
        </Container>
    );
};

export default LoginPage;