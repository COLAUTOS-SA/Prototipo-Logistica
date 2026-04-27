import { useAuth } from '../context/AuthContext';
import { USUARIOS, ROLES } from '../data/mockData';
import { Truck, Package, FileText } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '8px' }}>
            <Truck size={32} style={{ color: '#60a5fa' }} />
          </div>
          <h1>COLAUTOS</h1>
          <p>Sistema de Gestión Logística</p>
        </div>
        <p className="login-subtitle">Selecciona tu perfil para ingresar</p>
        <div className="login-users">
          {USUARIOS.map(user => (
            <button
              key={user.id}
              className="login-user-btn"
              onClick={() => login(user.id)}
            >
              <div className={`login-user-avatar ${user.rol}`}>
                {user.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
              </div>
              <div className="login-user-info">
                <h3>{user.nombre}</h3>
                <span>{ROLES[user.rol].label} · {user.sede}</span>
              </div>
            </button>
          ))}
        </div>
        <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '12px', color: '#64748b' }}>
          Prototipo de demostración · v1.0
        </p>
      </div>
    </div>
  );
}
