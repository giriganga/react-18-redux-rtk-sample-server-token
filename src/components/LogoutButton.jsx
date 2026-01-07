import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export default function LogoutButton() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');   // redirect to login page
    };

    return (
        <button onClick={handleLogout}>
            Logout
        </button>
    );
}
