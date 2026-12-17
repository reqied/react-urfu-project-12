import useAuthStore from "../store/auth.js";
import { Navigate } from 'react-router-dom'

function ChatPage() {
    const token = useAuthStore((state) => state.token);
    if (!token) {
        return <Navigate to='/login' replace></Navigate>
    }
    return (<div><p>odjsodapojpajodsoj[adoj[jo[sadjo[asdo[j</p></div>)
}

export default ChatPage;