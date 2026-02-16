import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!username || !password) {
            setError('Por favor completa todos los campos');
            return;
        }

        try {
            const response = await fetch(`http://localhost:8080/Register?username=${username}&password=${password}`);
            // Assuming backend return 200 OK on success
            if (response.ok) {
                // Redirect to Angular Login (Top Window)
                window.top.location.href = 'http://localhost:4200/login';
            } else {
                setError('Error en el registro');
            }
        } catch (err) {
            setError('Error al registrarse');
            console.error(err);
        }
    };

    return (
        <div className="auth-container">
            <h2>Registro (React)</h2>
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
                <button type="submit" className="btn btn-primary">Registrarse</button>
            </form>
            <p>
                ¿Ya tienes cuenta? <a href="http://localhost:4200/login" target="_top">Inicia Sesión</a>
            </p>
        </div>
    );
}

export default Register;

