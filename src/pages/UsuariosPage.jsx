import { USUARIOS, ROLES } from '../data/mockData';
import { Users, Plus, Shield, Mail, MapPin, Edit, Trash2 } from 'lucide-react';

export default function UsuariosPage() {
  return (
    <>
      <div className="page-header">
        <div className="page-header-top">
          <div>
            <h1>Gestión de Usuarios</h1>
            <p>Administración de perfiles y permisos del sistema</p>
          </div>
          <button className="btn btn-primary">
            <Plus size={16} />
            Nuevo Usuario
          </button>
        </div>
      </div>

      <div className="page-body">
        {/* Roles summary */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
          {Object.entries(ROLES).map(([key, rol]) => {
            const count = USUARIOS.filter(u => u.rol === key).length;
            return (
              <div key={key} className="card">
                <div className="card-body" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: key === 'admin' ? 'var(--primary-50)' : key === 'asistente' ? 'var(--success-50)' : 'var(--purple-50)',
                    color: key === 'admin' ? 'var(--primary-600)' : key === 'asistente' ? 'var(--success-600)' : 'var(--purple-600)',
                  }}>
                    <Shield size={22} />
                  </div>
                  <div>
                    <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--gray-900)' }}>{count}</div>
                    <div style={{ fontSize: '13px', color: 'var(--gray-500)' }}>{rol.label}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Usuarios Registrados</h3>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Usuario</th>
                  <th>Email</th>
                  <th>Rol</th>
                  <th>Sede</th>
                  <th>Permisos</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {USUARIOS.map(user => (
                  <tr key={user.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '13px',
                          fontWeight: 700,
                          color: 'white',
                          background: user.rol === 'admin' ? 'linear-gradient(135deg, var(--primary-500), var(--primary-700))' :
                            user.rol === 'asistente' ? 'linear-gradient(135deg, var(--success-500), var(--success-700))' :
                              'linear-gradient(135deg, var(--purple-500), var(--purple-600))',
                        }}>
                          {user.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
                        </div>
                        <span style={{ fontWeight: 500 }}>{user.nombre}</span>
                      </div>
                    </td>
                    <td style={{ fontSize: '13px', color: 'var(--gray-500)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Mail size={13} />
                        {user.email}
                      </div>
                    </td>
                    <td>
                      <span className={`user-role-badge ${user.rol}`}>
                        {ROLES[user.rol].label}
                      </span>
                    </td>
                    <td style={{ fontSize: '13px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--gray-600)' }}>
                        <MapPin size={13} />
                        {user.sede}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                        {ROLES[user.rol].permisos.map(p => (
                          <span key={p} style={{
                            fontSize: '11px',
                            padding: '2px 6px',
                            background: 'var(--gray-100)',
                            borderRadius: '3px',
                            color: 'var(--gray-600)',
                          }}>
                            {p}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button className="btn-icon" title="Editar">
                          <Edit size={14} />
                        </button>
                        <button className="btn-icon" title="Eliminar" style={{ color: 'var(--danger-500)' }}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
