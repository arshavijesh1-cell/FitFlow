
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, getCurrentUser } from '../services/api';
import '../style/Login.css';

function Login() {
    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setMessage('');
        setLoading(true);

        try {
            const data = await loginUser(username, password);

            localStorage.setItem('token', data.token);

            const user = await getCurrentUser();

            if (user.is_staff) {
                navigate('/dashboard');
            } else {
                navigate('/member-dashboard');
            }

        } catch (error) {
            localStorage.removeItem('token');
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h1>FitFlow</h1>
                <p>Smart Gym Management System</p>

                <form onSubmit={handleLogin}>
                    <label>Username</label>
                    <input
                        type="text"
                        placeholder="Enter username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                {message && <p>{message}</p>}
            </div>
        </div>
    );
}

export default Login;
