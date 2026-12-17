import App from './App.jsx';
import { BrowserRouter} from 'react-router-dom';
import { MantineProvider } from '@mantine/core';


export default async function init(socket) {
    return (
        <MantineProvider>
            <BrowserRouter>
                <App socket={socket} />
            </BrowserRouter>
        </MantineProvider>
    )
}