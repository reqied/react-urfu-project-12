import {Routes, Route} from 'react-router-dom';
import LoginPage from "./pages/LoginPage.jsx";
import ChatPage from "./pages/ChatPage.jsx";
import NotFound from "./pages/NotFound.jsx";


const App = ({ socket }) => (
      <Routes>
          <Route path="/" element={<ChatPage socket={socket}/>} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<NotFound />} />
      </Routes>
  )


export default App;