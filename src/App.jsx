import { Routes, Route } from 'react-router-dom';

import Header from './components/Header.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SingupPage.jsx';
import ChatPage from './pages/ChatPage.jsx';
import NotFound from './pages/NotFound.jsx';

const App = ({ socket }) => (
    <>
        <Header />

        <Routes>
            <Route path="/" element={<ChatPage socket={socket} />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    </>
);

export default App;