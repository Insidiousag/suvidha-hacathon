import React, { createContext, useContext, useState, useCallback } from 'react';

interface Citizen {
  id: string;
  name: string;
  aadhaar: string;
  mobile: string;
  accountId: string;
}

interface AuthContextType {
  citizen: Citizen | null;
  isAuthenticated: boolean;
  login: (method: string, value: string) => Promise<void>;
  logout: () => void;
}

const mockCitizen: Citizen = {
  id: 'CIT-2026-001',
  name: 'Rajesh Kumar',
  aadhaar: '****-****-1234',
  mobile: '98765-43210',
  accountId: 'ACC-MH-2026-7890',
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [citizen, setCitizen] = useState<Citizen | null>(null);

  const logout = useCallback(() => {
    setCitizen(null);
  }, []);

  const login = useCallback(async (_method: string, _value: string) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    setCitizen(mockCitizen);
  }, []);

  return (
    <AuthContext.Provider value={{ citizen, isAuthenticated: !!citizen, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
