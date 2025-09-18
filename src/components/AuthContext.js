import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'

  const login = (email) => {
    setUser({ email });
    setIsAuthModalOpen(false);
  };

  const signup = (email) => {
    setUser({ email });
    setIsAuthModalOpen(false);
  };

  const logout = () => {
    setUser(null);
  };

  const openAuthModal = (mode = 'login') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const switchAuthMode = (mode) => {
    setAuthMode(mode);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthModalOpen,
      authMode,
      login,
      signup,
      logout,
      openAuthModal,
      closeAuthModal,
      switchAuthMode
    }}>
      {children}
    </AuthContext.Provider>
  );
};