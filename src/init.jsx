import App from './App.jsx';
import { BrowserRouter} from 'react-router-dom';
import { MantineProvider } from '@mantine/core';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import '@mantine/core/styles.css';

export default async function init(socket) {
    const client = new QueryClient();
    return (
        <QueryClientProvider client={client}>
            <MantineProvider>
                <BrowserRouter>
                    <App socket={socket} />
                </BrowserRouter>
            </MantineProvider>
        </QueryClientProvider>
    )
}