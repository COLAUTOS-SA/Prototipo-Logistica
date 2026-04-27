import { useState } from 'react';
import {
  Upload, FileText, Truck, Package, ArrowLeftRight,
  CheckCircle, Camera
} from 'lucide-react';

const TIPOS_DOCUMENTO = [
  { id: 'manifiesto', label: 'Manifiesto', icon: Truck, buscarPor: 'VIN', color: 'manifiesto' },
  { id: 'remesa', label: 'Remesa', icon: Package, buscarPor: 'Número de Remesa', color: 'remesa' },
  { id: 'inventario', label: 'Inventario', icon: FileText, buscarPor: 'Número de Remesa', color: 'inventario' },
  { id: 'inventario_traslado', label: 'Inventario de Traslado', icon: ArrowLeftRight, buscarPor: 'VIN', color: 'traslado' },
];

export default function CargarDocumentosPage() {
  const [tipoSeleccionado, setTipoSeleccionado] = useState(null);
  const [identificador, setIdentificador] = useState('');
  const [archivos, setArchivos] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tipoSeleccionado && identificador && archivos.length > 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setTipoSeleccionado(null);
    setIdentificador('');
    setArchivos([]);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <>
        <div className="page-header">
          <h1>Cargar Documentos</h1>
        </div>
        <div className="page-body">
          <div style={{
            textAlign: 'center',
            padding: '60px 24px',
            background: 'white',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--gray-200)'
          }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'var(--success-50)',
              color: 'var(--success-600)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px'
            }}>
              <CheckCircle size={32} />
            </div>
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '8px' }}>
              Documento cargado exitosamente
            </h2>
            <p style={{ fontSize: '14px', color: 'var(--gray-500)', marginBottom: '24px' }}>
              El {tipoSeleccionado?.label} ha sido almacenado y asociado al identificador <strong>{identificador}</strong>.
            </p>
            <button className="btn btn-primary" onClick={handleReset}>
              Cargar otro documento
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Cargar Documentos</h1>
          <p>Escaneo y almacenamiento digital de manifiestos, remesas e inventarios</p>
        </div>
      </div>

      <div className="page-body">
        <form onSubmit={handleSubmit}>
          {/* Paso 1: Tipo de documento */}
          <div className="card" style={{ marginBottom: '20px' }}>
            <div className="card-header">
              <h3>1. Seleccione el tipo de documento</h3>
            </div>
            <div className="card-body">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
                {TIPOS_DOCUMENTO.map(tipo => {
                  const Icon = tipo.icon;
                  const isSelected = tipoSeleccionado?.id === tipo.id;
                  return (
                    <button
                      key={tipo.id}
                      type="button"
                      onClick={() => { setTipoSeleccionado(tipo); setIdentificador(''); }}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '20px 16px',
                        border: `2px solid ${isSelected ? 'var(--primary-500)' : 'var(--gray-200)'}`,
                        borderRadius: 'var(--radius-md)',
                        background: isSelected ? 'var(--primary-50)' : 'white',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        fontFamily: 'inherit',
                      }}
                    >
                      <div className={`doc-card-icon ${tipo.color}`} style={{ width: '48px', height: '48px' }}>
                        <Icon size={24} />
                      </div>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: isSelected ? 'var(--primary-700)' : 'var(--gray-700)'
                      }}>
                        {tipo.label}
                      </span>
                      <span style={{ fontSize: '11px', color: 'var(--gray-500)' }}>
                        Buscar por: {tipo.buscarPor}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Paso 2: Identificador */}
          {tipoSeleccionado && (
            <div className="card" style={{ marginBottom: '20px' }}>
              <div className="card-header">
                <h3>2. Ingrese el {tipoSeleccionado.buscarPor}</h3>
              </div>
              <div className="card-body">
                <div className="form-group">
                  <label>{tipoSeleccionado.buscarPor} <span className="required">*</span></label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder={tipoSeleccionado.buscarPor === 'VIN' ? 'Ej: 3MDDJ2HAAVM461828' : 'Ej: VIG-2100766'}
                    value={identificador}
                    onChange={e => setIdentificador(e.target.value.toUpperCase())}
                    style={{ maxWidth: '400px', fontFamily: 'monospace' }}
                  />
                </div>
                {(tipoSeleccionado.id === 'remesa' || tipoSeleccionado.id === 'inventario') && (
                  <div className="alert-banner info" style={{ marginTop: '12px', marginBottom: 0 }}>
                    <FileText size={16} />
                    <span>Las remesas e inventarios de llegada se cargan con el <strong>número de remesa</strong> (Ej: VIG-2100766).</span>
                  </div>
                )}
                {(tipoSeleccionado.id === 'manifiesto' || tipoSeleccionado.id === 'inventario_traslado') && (
                  <div className="alert-banner info" style={{ marginTop: '12px', marginBottom: 0 }}>
                    <FileText size={16} />
                    <span>Los manifiestos e inventarios de traslado se cargan con el <strong>VIN</strong> del vehículo.</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Paso 3: Archivo */}
          {tipoSeleccionado && identificador && (
            <div className="card" style={{ marginBottom: '20px' }}>
              <div className="card-header">
                <h3>3. Cargue el documento escaneado</h3>
              </div>
              <div className="card-body">
                <div
                  className="upload-zone"
                  onClick={() => setArchivos([`${tipoSeleccionado.id}_${identificador}.pdf`])}
                >
                  <Upload size={32} />
                  <p>Clic para seleccionar el archivo escaneado</p>
                  <span>PDF, JPG, PNG (máx. 20MB)</span>
                </div>
                {archivos.length > 0 && (
                  <div className="uploaded-files" style={{ marginTop: '12px' }}>
                    {archivos.map((f, i) => (
                      <div key={i} className="uploaded-file">
                        <FileText size={12} /> {f}
                        <button type="button" onClick={() => setArchivos([])}>×</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {tipoSeleccionado && identificador && archivos.length > 0 && (
            <button type="submit" className="btn btn-primary" style={{ padding: '14px 32px' }}>
              <Upload size={16} />
              Cargar Documento
            </button>
          )}
        </form>
      </div>
    </>
  );
}
