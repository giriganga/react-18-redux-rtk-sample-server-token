import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();

    /* const handleLogin = (role) => {
        login('fake-token', role);

        if (role === 'staff') {
            navigate('/factory');   // staff → factory
        } else if (role === 'manager') {
            navigate('/products');  // manager → products (can also go to factory)
        } else {
            navigate('/branches');  // admin → branches
        }
    }; */
    const handleLogin = async (role) => {
        await login(role, 'password'); // demo password
        if (role === 'staff') navigate('/factory');
        else if (role === 'manager') navigate('/products');
        else navigate('/branches');
    };


    return (
        <div>
            <h2>Login</h2>
            <button onClick={() => handleLogin('admin')}>Login as Admin</button>
            <button onClick={() => handleLogin('manager')}>Login as Manager</button>
            <button onClick={() => handleLogin('staff')}>Login as Staff</button>
        </div>
    );
}
