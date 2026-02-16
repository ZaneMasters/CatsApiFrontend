import React, { useEffect, useState } from 'react';

function Profile() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        // 1. Try to get from localStorage first
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

        // 2. Listen for messages from Angular (Parent)
        const handleMessage = (event) => {
            // Verify origin for security
            if (event.origin !== 'http://localhost:4200') return;

            if (event.data && event.data.type === 'AUTH_SYNC' && event.data.user) {
                console.log('React: Received User Data', event.data.user);
                localStorage.setItem('currentUser', JSON.stringify(event.data.user));
                setUser(event.data.user);
            }
        };

        window.addEventListener('message', handleMessage);

        // 3. Notify Parent (Angular) that React is ready to receive data
        if (window.parent) {
            console.log('React: Sending PROFILE_READY');
            window.parent.postMessage({ type: 'PROFILE_READY' }, 'http://localhost:4200');
        }

        return () => {
            window.removeEventListener('message', handleMessage);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('currentUser');
        // Redirect parent to login
        window.top.location.href = 'http://localhost:4200/login';
    };

    if (!user) {
        return (
            <div className="dashboard-container">
                <p>Cargando perfil...</p>
            </div>
        );
    }

    return (
        <div className="dashboard-container">
            <h2>Perfil de Usuario (React)</h2>
            <div className="user-card">
                <div className="avatar">
                    {user.username.charAt(0).toUpperCase()}
                </div>
                <p><strong>Usuario:</strong> {user.username}</p>
                <div style={{ marginTop: '20px' }}>
                    <button onClick={handleLogout} className="btn btn-danger">Cerrar Sesión</button>
                </div>
            </div>
        </div>
    );
}

export default Profile;


