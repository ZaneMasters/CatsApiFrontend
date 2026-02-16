import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!username || !password) {
            setError('Por favor completa todos los campos');
            return;
        }

        try {
            const response = await fetch(`http://localhost:8080/login?username=${username}&password=${password}`);
            const data = await response.json();

            if (data) {
                localStorage.setItem('reactUser', JSON.stringify(data));
                navigate('/dashboard');
            } else {
                setError('Credenciales inválidas');
            }
        } catch (err) {
            setError('Error al iniciar sesión');
            console.error(err);
        }
    };

    return (
        <div className="auth-container">
            <h2>Iniciar Sesión (React)</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Usuario</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="form-control"
                        placeholder="Usuario"
                    />
                </div>
                <div className="form-group">
                    <label>Contraseña</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="form-control"
                        placeholder="Contraseña"
                    />
                </div>
                {error && <div className="alert-error">{error}</div>}
                <button type="submit" className="btn btn-primary">Ingresar</button>
            </form>
            <p>
                ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
            </p>
        </div>
    );
}

export default Login;
