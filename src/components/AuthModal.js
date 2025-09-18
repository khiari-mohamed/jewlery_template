import React from 'react';
import '../styles/AuthModal.css';
import { LuX } from 'react-icons/lu';
import Login from './Login';
import Signup from './Signup';
import { useAuth } from './AuthContext';

const AuthModal = () => {
  const { 
    isAuthModalOpen, 
    authMode, 
    login, 
    signup, 
    closeAuthModal, 
    switchAuthMode 
  } = useAuth();

  if (!isAuthModalOpen) return null;

  return (
    <div className="auth-modal-overlay" onClick={closeAuthModal}>
      <div className="auth-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="auth-modal-close" onClick={closeAuthModal}>
          <LuX size={24} />
        </button>
        
        {authMode === 'login' ? (
          <Login 
            onSwitchToSignup={() => switchAuthMode('signup')}
            onLogin={login}
          />
        ) : (
          <Signup 
            onSwitchToLogin={() => switchAuthMode('login')}
            onSignup={signup}
          />
        )}
      </div>
    </div>
  );
};

export default AuthModal;