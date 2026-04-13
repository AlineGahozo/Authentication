import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Profile from './components/Profile';
import './styles/App.css';

function App() {
    const [authType, setAuthType] = useState('session');
    const [showLogin, setShowLogin] = useState(true);

    return (
        <Router>
            <div className="App">
                <h1>Authentication Practice Project</h1>
                
                <div className="current-badge">
                    Current: <strong>{authType.toUpperCase()}</strong> Authentication
                </div>
                
                <div className="main-content">
                    <Routes>
                        <Route path="/" element={
                            <>
                                {showLogin ? (
                                    <>
                                        <Login authType={authType} />
                                        <button 
                                            className="auth-toggle-btn"
                                            onClick={() => setShowLogin(false)}>
                                            Don't have an account? Register
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Register authType={authType} />
                                        <button 
                                            className="auth-toggle-btn"
                                            onClick={() => setShowLogin(true)}>
                                            Already have an account? Login
                                        </button>
                                    </>
                                )}
                                
                                {/* Auth selector buttons - shows on login/register page */}
                                <div className="auth-selector">
                                    <button 
                                        onClick={() => setAuthType('session')}
                                        className={authType === 'session' ? 'active' : ''}>
                                        Session
                                    </button>
                                    <button 
                                        onClick={() => setAuthType('cookie')}
                                        className={authType === 'cookie' ? 'active' : ''}>
                                        Cookie
                                    </button>
                                    <button 
                                        onClick={() => setAuthType('token')}
                                        className={authType === 'token' ? 'active' : ''}>
                                        JWT
                                    </button>
                                </div>
                            </>
                        } />
                        <Route path="/profile" element={
                            <>
                                <Profile authType={authType} />
                                
                                {/* Auth selector buttons - ALSO shows on profile page */}
                                <div className="auth-selector">
                                    <button 
                                        onClick={() => setAuthType('session')}
                                        className={authType === 'session' ? 'active' : ''}>
                                        Session
                                    </button>
                                    <button 
                                        onClick={() => setAuthType('cookie')}
                                        className={authType === 'cookie' ? 'active' : ''}>
                                        Cookie
                                    </button>
                                    <button 
                                        onClick={() => setAuthType('token')}
                                        className={authType === 'token' ? 'active' : ''}>
                                        JWT
                                    </button>
                                </div>
                            </>
                        } />
                    </Routes>
                </div>
            </div>
        </Router>
    );
}

export default App;