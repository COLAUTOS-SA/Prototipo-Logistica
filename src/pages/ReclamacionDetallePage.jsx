import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { RECLAMACIONES, ESTADOS_RECLAMACION } from '../data/mockData';
import {
  ArrowLeft, Clock, FileText, Image, Video,
  MapPin, Truck, User, Calendar, Hash,
  CheckCircle, AlertTriangle, Download, Upload,
  DollarSign, Receipt
} from 'lucide-react';

export default function ReclamacionDetallePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { usuario, tienePermiso } = useAuth();
  const [showCotizacionForm, setShowCotizacionForm] = useState(false);
  const [cotizacionData, setCotizacionData] = useState({ valor: '', descripcion: '', archivo: '' });
  const [cotizacionEnviada, setCotizacionEnviada] = useState(false);

  const rec = RECLAMACIONES.find(r => r.id === id);

  if (!rec) {
    return (
      <>
        <div className="page-header">
          <h1>Reclamación no encontrada</h1>
        </div>
        <div className="page-body">
          <button className="btn btn-secondary" onClick={() => navigate('/reclamaciones')}>
            <ArrowLeft size={16} /> Volver
          </button>
        </div>
      </>
    );
  }

  const estadoInfo = ESTADOS_RECLAMACION.find(e => e.id === rec.estado);
  const daysClass = rec.diasHabiles <= 5 ? 'safe' : rec.diasHabiles <= 8 ? 'warning' : 'danger';
  const showDays = !['cerrada', 'radicada_vigia', 'aprobada', 'en_facturacion'].includes(rec.estado);
  const estadoIndex = ESTADOS_RECLAMACION.findIndex(e => e.id === rec.estado);

  // Colisión puede subir cotización cuando está en gestión o abierta
  const canUploadCotizacion = tienePermiso('subir_cotizacion') && ['abierta', 'en_gestion'].includes(rec.estado);
  // Colisión puede subir factura cuando está aprobada
  const canUploadFactura = tienePermiso('subir_cotizacion') && ['aprobada', 'en_facturacion'].includes(rec.estado);

  const handleCotizacionSubmit = () => {
    setCotizacionEnviada(true);
    setShowCotizacionForm(false);
  };

  return (
    <>
      <div className="page-header">
        <div className="page-header-top">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button className="btn-icon" onClick={() => navigate('/reclamaciones')}>
              <ArrowLeft size={18} />
            </button>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <h1>{rec.id}</h1>
                <span className={`badge badge-${rec.estado}`}>{estadoInfo?.label}</span>
              </div>
              <p>{rec.vehiculo}</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-secondary">
              <Download size={16} />
              Exportar
            </button>
            {rec.estado !== 'cerrada' && usuario?.rol === 'admin' && (
              <button className="btn btn-primary">
                Cambiar Estado
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="page-body">
        {/* Status flow */}
        <div className="status-flow">
          {ESTADOS_RECLAMACION.map((estado, i) => (
            <div key={estado.id} style={{ display: 'flex', alignItems: 'center', gap: '4px', flex: 1 }}>
              <div
                className={`status-step ${i === estadoIndex ? 'active' : i < estadoIndex ? 'completed' : ''}`}
              >
                {i < estadoIndex && <CheckCircle size={12} style={{ marginRight: '4px' }} />}
                {estado.label}
              </div>
              {i < ESTADOS_RECLAMACION.length - 1 && (
                <div className={`status-connector ${i < estadoIndex ? 'completed' : ''}`} />
              )}
            </div>
          ))}
        </div>

        {showDays && (
          <div className={`alert-banner ${rec.diasHabiles >= 8 ? 'danger' : rec.diasHabiles >= 6 ? 'warning' : 'info'}`}>
            <Clock size={18} />
            <span>
              <strong>{rec.diasHabiles} de {rec.diasLimite} días hábiles</strong> transcurridos para radicar en Vigía.
              {rec.diasHabiles >= 8 && ' ¡Próximo a vencer!'}
            </span>
          </div>
        )}

        {/* Cotización enviada alert */}
        {cotizacionEnviada && (
          <div className="alert-banner info" style={{ background: '#f0fdf4', borderColor: '#86efac', color: '#166534' }}>
            <CheckCircle size={18} />
            <span><strong>Cotización enviada exitosamente.</strong> El área de logística ha sido notificada.</span>
          </div>
        )}

        <div className="detail-grid">
          <div>
            {/* Información General */}
            <div className="detail-section">
              <div className="card">
                <div className="card-header">
                  <h3><AlertTriangle size={16} /> Información de la Reclamación</h3>
                </div>
                <div className="card-body">
                  <div className="detail-field">
                    <span className="detail-label">ID Reclamación</span>
                    <span className="detail-value">{rec.id}</span>
                  </div>
                  <div className="detail-field">
                    <span className="detail-label">VIN</span>
                    <span className="detail-value vin-display">{rec.vin}</span>
                  </div>
                  <div className="detail-field">
                    <span className="detail-label">Vehículo</span>
                    <span className="detail-value">{rec.vehiculo}</span>
                  </div>
                  <div className="detail-field">
                    <span className="detail-label">Tipo de Novedad</span>
                    <span className="detail-value"><span className="badge-tipo">{rec.tipoNovedad}</span></span>
                  </div>
                  <div className="detail-field">
                    <span className="detail-label">Descripción</span>
                    <span className="detail-value">{rec.descripcion}</span>
                  </div>
                  <div className="detail-field">
                    <span className="detail-label">Fecha de Reporte</span>
                    <span className="detail-value">{new Date(rec.fechaReporte).toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div className="detail-field">
                    <span className="detail-label">Transportadora</span>
                    <span className="detail-value">{rec.transportadora}</span>
                  </div>
                  <div className="detail-field">
                    <span className="detail-label">No. Remesa</span>
                    <span className="detail-value" style={{ fontWeight: 600, color: 'var(--primary-600)' }}>{rec.remesaNo}</span>
                  </div>
                  <div className="detail-field">
                    <span className="detail-label">No. Manifiesto</span>
                    <span className="detail-value">{rec.manifiestoNo}</span>
                  </div>
                  {rec.radicadoVigia && (
                    <div className="detail-field">
                      <span className="detail-label">Radicado Vigía</span>
                      <span className="detail-value" style={{ fontWeight: 600, color: 'var(--success-600)' }}>{rec.radicadoVigia}</span>
                    </div>
                  )}
                  {rec.cotizacion && (
                    <div className="detail-field">
                      <span className="detail-label">Cotización</span>
                      <span className="detail-value" style={{ fontWeight: 600 }}>{rec.cotizacion}</span>
                    </div>
                  )}
                  <div className="detail-field">
                    <span className="detail-label">Reportado por</span>
                    <span className="detail-value">{rec.reportadoPor}</span>
                  </div>
                  <div className="detail-field">
                    <span className="detail-label">Responsable actual</span>
                    <span className="detail-value">{rec.responsableActual}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ============================================
                SECCIÓN COLISIÓN: Subir Cotización / Factura
                ============================================ */}
            {(canUploadCotizacion || canUploadFactura) && (
              <div className="detail-section">
                <div className="card" style={{ border: '2px solid var(--purple-500)' }}>
                  <div className="card-header" style={{ background: 'var(--purple-50)' }}>
                    <h3 style={{ color: 'var(--purple-600)' }}>
                      <Receipt size={16} />
                      {canUploadCotizacion ? ' Subir Cotización' : ' Subir Factura'}
                      <span style={{ fontSize: '11px', fontWeight: 400, marginLeft: '8px', color: 'var(--gray-500)' }}>
                        (Área de Colisión)
                      </span>
                    </h3>
                  </div>
                  <div className="card-body">
                    {!showCotizacionForm ? (
                      <div style={{ textAlign: 'center', padding: '20px' }}>
                        <div style={{
                          width: '56px', height: '56px', borderRadius: '50%',
                          background: 'var(--purple-50)', color: 'var(--purple-600)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          margin: '0 auto 12px'
                        }}>
                          {canUploadCotizacion ? <DollarSign size={28} /> : <Receipt size={28} />}
                        </div>
                        <p style={{ fontSize: '14px', color: 'var(--gray-600)', marginBottom: '16px' }}>
                          {canUploadCotizacion
                            ? 'Evalúe la novedad y suba la cotización para que Logística pueda radicar en Vigía.'
                            : 'Suba la factura de reparación y el certificado de novedad.'}
                        </p>
                        <button
                          className="btn btn-primary"
                          style={{ background: 'var(--purple-600)' }}
                          onClick={() => setShowCotizacionForm(true)}
                        >
                          <Upload size={16} />
                          {canUploadCotizacion ? 'Subir Cotización' : 'Subir Factura'}
                        </button>
                      </div>
                    ) : (
                      <div>
                        <div className="form-group">
                          <label>Valor de la {canUploadCotizacion ? 'cotización' : 'factura'} <span className="required">*</span></label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Ej: $850.000"
                            value={cotizacionData.valor}
                            onChange={e => setCotizacionData({ ...cotizacionData, valor: e.target.value })}
                          />
                        </div>
                        <div className="form-group">
                          <label>Descripción del trabajo <span className="required">*</span></label>
                          <textarea
                            className="form-control"
                            placeholder={canUploadCotizacion
                              ? 'Describa el daño evaluado y el trabajo requerido...'
                              : 'Detalle de la factura y trabajos realizados...'}
                            value={cotizacionData.descripcion}
                            onChange={e => setCotizacionData({ ...cotizacionData, descripcion: e.target.value })}
                            rows={3}
                          />
                        </div>
                        <div className="form-group">
                          <label>Archivo {canUploadCotizacion ? 'de cotización' : '(factura + certificado)'} <span className="required">*</span></label>
                          <div
                            className="upload-zone"
                            onClick={() => setCotizacionData({ ...cotizacionData, archivo: canUploadCotizacion ? 'cotizacion_colision.pdf' : 'factura_reparacion.pdf' })}
                          >
                            <Upload size={24} />
                            <p>Clic para adjuntar archivo</p>
                            <span>PDF, JPG, PNG (máx. 10MB)</span>
                          </div>
                          {cotizacionData.archivo && (
                            <div className="uploaded-files" style={{ marginTop: '8px' }}>
                              <div className="uploaded-file">
                                <FileText size={12} /> {cotizacionData.archivo}
                                <button type="button" onClick={() => setCotizacionData({ ...cotizacionData, archivo: '' })}>×</button>
                              </div>
                            </div>
                          )}
                        </div>
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                          <button className="btn btn-secondary" onClick={() => setShowCotizacionForm(false)}>
                            Cancelar
                          </button>
                          <button
                            className="btn btn-primary"
                            style={{ background: 'var(--purple-600)' }}
                            onClick={handleCotizacionSubmit}
                          >
                            <CheckCircle size={16} />
                            Enviar {canUploadCotizacion ? 'Cotización' : 'Factura'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Historial / Timeline */}
            <div className="detail-section">
              <div className="card">
                <div className="card-header">
                  <h3><Clock size={16} /> Historial de Movimientos</h3>
                </div>
                <div className="card-body">
                  <div className="timeline">
                    {rec.historial.map((item, i) => (
                      <div key={i} className="timeline-item">
                        <div className="timeline-dot" />
                        <div className="timeline-date">
                          {new Date(item.fecha).toLocaleDateString('es-CO', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </div>
                        <div className="timeline-action">{item.accion}</div>
                        <div className="timeline-user">
                          <User size={12} style={{ display: 'inline', marginRight: '4px' }} />
                          {item.usuario}
                        </div>
                        {item.detalle && (
                          <div className="timeline-detail">{item.detalle}</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Archivos */}
          <div>
            <div className="detail-section">
              <div className="card">
                <div className="card-header">
                  <h3><Image size={16} /> Fotos ({rec.fotos.length})</h3>
                </div>
                <div className="card-body">
                  {rec.fotos.length > 0 ? (
                    <div className="files-list">
                      {rec.fotos.map((foto, i) => (
                        <div key={i} className="file-item">
                          <div className="file-icon photo"><Image size={16} /></div>
                          {foto}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p style={{ fontSize: '13px', color: 'var(--gray-400)', textAlign: 'center', padding: '12px' }}>
                      Sin fotos adjuntas
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="detail-section">
              <div className="card">
                <div className="card-header">
                  <h3><Video size={16} /> Videos ({rec.videos.length})</h3>
                </div>
                <div className="card-body">
                  {rec.videos.length > 0 ? (
                    <div className="files-list">
                      {rec.videos.map((video, i) => (
                        <div key={i} className="file-item">
                          <div className="file-icon video"><Video size={16} /></div>
                          {video}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p style={{ fontSize: '13px', color: 'var(--gray-400)', textAlign: 'center', padding: '12px' }}>
                      Sin videos adjuntos
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="detail-section">
              <div className="card">
                <div className="card-header">
                  <h3><FileText size={16} /> Soportes ({rec.soportes.length})</h3>
                </div>
                <div className="card-body">
                  {rec.soportes.length > 0 ? (
                    <div className="files-list">
                      {rec.soportes.map((doc, i) => (
                        <div key={i} className="file-item">
                          <div className="file-icon doc"><FileText size={16} /></div>
                          {doc}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p style={{ fontSize: '13px', color: 'var(--gray-400)', textAlign: 'center', padding: '12px' }}>
                      Sin soportes adjuntos
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
