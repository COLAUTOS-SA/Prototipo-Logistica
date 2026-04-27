import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, AlertTriangle, FileText, Upload,
  Users, LogOut, Bell, Truck
} from 'lucide-react';
import { RECLAMACIONES } from '../data/mockData';

export default function Layout() {
  const { usuario, logout, tienePermiso } = useAuth();
  const navigate = useNavigate();

  const reclamacionesAbiertas = RECLAMACIONES.filter(r => r.estado === 'abierta').length;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>🚗 COLAUTOS</h2>
          <p>Gestión Logística</p>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-title">Principal</div>
          <NavLink to="/dashboard" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <div className="sidebar-section-title">Operaciones</div>
          <NavLink to="/reclamaciones" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <AlertTriangle size={18} />
            Reclamaciones
            {reclamacionesAbiertas > 0 && (
              <span className="sidebar-badge">{reclamacionesAbiertas}</span>
            )}
          </NavLink>
          <NavLink to="/documentos" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <FileText size={18} />
            Documentos
          </NavLink>
          {(tienePermiso('crear') || usuario?.rol === 'admin') && (
            <NavLink to="/cargar" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <Upload size={18} />
              Cargar Documentos
            </NavLink>
          )}

          {tienePermiso('gestionar_usuarios') && (
            <>
              <div className="sidebar-section-title">Administración</div>
              <NavLink to="/usuarios" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                <Users size={18} />
                Usuarios
              </NavLink>
            </>
          )}
        </nav>

        <div className="sidebar-user">
          <div className="sidebar-user-avatar">
            {usuario?.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
          </div>
          <div className="sidebar-user-info">
            <h4>{usuario?.nombre}</h4>
            <span>{usuario?.rolLabel}</span>
          </div>
          <button className="sidebar-logout" onClick={handleLogout} title="Cerrar sesión">
            <LogOut size={18} />
          </button>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
