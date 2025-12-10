import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import '../styles/variables.css';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        cultural_background: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const { username, email, password, cultural_background } = formData;

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const url = isLogin ? 'http://localhost:5001/api/auth/login' : 'http://localhost:5001/api/auth/register';

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(isLogin ? { email, password } : formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.msg || 'Something went wrong');
            }

            // Save token
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            navigate('/');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="container" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100vh', paddingBottom: 0 }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '8px', textAlign: 'center' }}>Heritage Kitchen</h1>
            <p style={{ textAlign: 'center', color: 'var(--color-indigo)', marginBottom: '32px' }}>
                {isLogin ? 'Welcome back to your community.' : 'Join the cultural table.'}
            </p>

            {error && <div style={{ background: '#f8d7da', color: '#721c24', padding: '10px', borderRadius: '4px', marginBottom: '16px' }}>{error}</div>}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {!isLogin && (
                    <>
                        <input
                            type="text"
                            placeholder="Username"
                            name="username"
                            value={username}
                            onChange={handleChange}
                            style={inputStyle}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Cultural Background (e.g. Italian, Nigerian)"
                            name="cultural_background"
                            value={cultural_background}
                            onChange={handleChange}
                            style={inputStyle}
                        />
                    </>
                )}
                <input
                    type="email"
                    placeholder="Email Address"
                    name="email"
                    value={email}
                    onChange={handleChange}
                    style={inputStyle}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    name="password"
                    value={password}
                    onChange={handleChange}
                    style={inputStyle}
                    required
                />

                <Button type="submit" variant="primary" style={{ marginTop: '16px' }}>
                    {isLogin ? 'Log In' : 'Sign Up'}
                </Button>
            </form>

            <div style={{ marginTop: '24px', textAlign: 'center' }}>
                <button
                    onClick={() => setIsLogin(!isLogin)}
                    style={{ background: 'none', border: 'none', color: 'var(--color-burgundy)', textDecoration: 'underline' }}
                >
                    {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Log In"}
                </button>
            </div>
        </div>
    );
};

const inputStyle = {
    padding: '16px',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid #ddd',
    fontSize: '16px',
    fontFamily: 'var(--font-body)'
};

export default Login;
