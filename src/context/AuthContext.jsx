import { createContext, useContext, useState } from 'react';
import { USUARIOS, ROLES } from '../data/mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);

  const login = (userId) => {
    const user = USUARIOS.find(u => u.id === userId);
    if (user) {
      setUsuario({ ...user, permisos: ROLES[user.rol].permisos, rolLabel: ROLES[user.rol].label });
    }
  };

  const logout = () => setUsuario(null);

  const tienePermiso = (permiso) => {
    if (!usuario) return false;
    return usuario.permisos.includes(permiso);
  };

  return (
    <AuthContext.Provider value={{ usuario, login, logout, tienePermiso }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
