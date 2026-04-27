import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TIPOS_NOVEDAD, TRANSPORTADORAS, SEDES } from '../data/mockData';
import {
  ArrowLeft, Upload, Camera, Video, FileText,
  AlertTriangle, X, CheckCircle
} from 'lucide-react';

export default function NuevaReclamacionPage() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    vin: '',
    vehiculo: '',
    tipoNovedad: '',
    transportadora: '',
    remesaNo: '',
    manifiestoNo: '',
    descripcion: '',
  });
  const [fotos, setFotos] = useState([]);
  const [videos, setVideos] = useState([]);
  const [soportes, setSoportes] = useState([]);
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.vin) newErrors.vin = 'El VIN es obligatorio';
    if (!form.vehiculo) newErrors.vehiculo = 'El vehículo es obligatorio';
    if (!form.tipoNovedad) newErrors.tipoNovedad = 'Seleccione el tipo de novedad';
    if (!form.transportadora) newErrors.transportadora = 'Seleccione la transportadora';
    if (!form.remesaNo) newErrors.remesaNo = 'El número de remesa es obligatorio';
    if (!form.descripcion) newErrors.descripcion = 'La descripción es obligatoria';
    if (fotos.length === 0) newErrors.fotos = 'Debe adjuntar al menos una foto';
    if (soportes.length === 0) newErrors.soportes = 'Debe adjuntar la remesa y el inventario';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const addFiles = (setter, fileNames) => {
    setter(prev => [...prev, ...fileNames]);
  };

  const removeFile = (setter, index) => {
    setter(prev => prev.filter((_, i) => i !== index));
  };

  if (submitted) {
    return (
      <>
        <div className="page-header">
          <h1>Nueva Reclamación</h1>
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
              Reclamación registrada exitosamente
            </h2>
            <p style={{ fontSize: '14px', color: 'var(--gray-500)', marginBottom: '24px' }}>
              La reclamación ha sido creada y se ha notificado al área de logística para su gestión.
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => navigate('/reclamaciones')}>
                Ver Reclamaciones
              </button>
              <button className="btn btn-primary" onClick={() => { setSubmitted(false); setForm({ vin: '', vehiculo: '', tipoNovedad: '', transportadora: '', remesaNo: '', manifiestoNo: '', descripcion: '' }); setFotos([]); setVideos([]); setSoportes([]); }}>
                Crear Otra
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="page-header">
        <div className="page-header-top">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button className="btn-icon" onClick={() => navigate('/reclamaciones')}>
              <ArrowLeft size={18} />
            </button>
            <div>
              <h1>Nueva Reclamación</h1>
              <p>Complete todos los campos obligatorios para registrar la novedad</p>
            </div>
          </div>
        </div>
      </div>

      <div className="page-body">
        <div className="alert-banner info">
          <AlertTriangle size={18} />
          <span>
            Los campos marcados con <strong>*</strong> son obligatorios. La reclamación no puede ser enviada sin fotos y soportes adjuntos.
          </span>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
            <div>
              {/* Datos del vehículo */}
              <div className="card" style={{ marginBottom: '20px' }}>
                <div className="card-header">
                  <h3>Datos del Vehículo</h3>
                </div>
                <div className="card-body">
                  <div className="form-row">
                    <div className="form-group">
                      <label>VIN <span className="required">*</span></label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Ej: 3MDDJ2HAAVM461828"
                        value={form.vin}
                        onChange={e => handleChange('vin', e.target.value.toUpperCase())}
                        maxLength={17}
                        style={{ fontFamily: 'monospace' }}
                      />
                      {errors.vin && <span style={{ color: 'var(--danger-500)', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.vin}</span>}
                    </div>
                    <div className="form-group">
                      <label>Vehículo <span className="required">*</span></label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Ej: Mazda CX-30 2026"
                        value={form.vehiculo}
                        onChange={e => handleChange('vehiculo', e.target.value)}
                      />
                      {errors.vehiculo && <span style={{ color: 'var(--danger-500)', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.vehiculo}</span>}
                    </div>
                  </div>
                </div>
              </div>

              {/* Datos de la novedad */}
              <div className="card" style={{ marginBottom: '20px' }}>
                <div className="card-header">
                  <h3>Datos de la Novedad</h3>
                </div>
                <div className="card-body">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Tipo de Novedad <span className="required">*</span></label>
                      <select
                        className="form-control"
                        value={form.tipoNovedad}
                        onChange={e => handleChange('tipoNovedad', e.target.value)}
                      >
                        <option value="">Seleccionar...</option>
                        {TIPOS_NOVEDAD.map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                      {errors.tipoNovedad && <span style={{ color: 'var(--danger-500)', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.tipoNovedad}</span>}
                    </div>
                    <div className="form-group">
                      <label>Transportadora <span className="required">*</span></label>
                      <select
                        className="form-control"
                        value={form.transportadora}
                        onChange={e => handleChange('transportadora', e.target.value)}
                      >
                        <option value="">Seleccionar...</option>
                        {TRANSPORTADORAS.map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                      {errors.transportadora && <span style={{ color: 'var(--danger-500)', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.transportadora}</span>}
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>No. Remesa <span className="required">*</span></label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Ej: VIG-2100766"
                        value={form.remesaNo}
                        onChange={e => handleChange('remesaNo', e.target.value.toUpperCase())}
                      />
                      {errors.remesaNo && <span style={{ color: 'var(--danger-500)', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.remesaNo}</span>}
                    </div>
                    <div className="form-group">
                      <label>No. Manifiesto</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Ej: 410900097167"
                        value={form.manifiestoNo}
                        onChange={e => handleChange('manifiestoNo', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Descripción de la Novedad <span className="required">*</span></label>
                    <textarea
                      className="form-control"
                      placeholder="Describa detalladamente la novedad encontrada en el vehículo..."
                      value={form.descripcion}
                      onChange={e => handleChange('descripcion', e.target.value)}
                      rows={4}
                    />
                    {errors.descripcion && <span style={{ color: 'var(--danger-500)', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.descripcion}</span>}
                  </div>
                </div>
              </div>
            </div>

            {/* Archivos adjuntos */}
            <div>
              <div className="card" style={{ marginBottom: '20px' }}>
                <div className="card-header">
                  <h3><Camera size={16} /> Fotos <span className="required">*</span></h3>
                </div>
                <div className="card-body">
                  <div
                    className="upload-zone"
                    onClick={() => addFiles(setFotos, [`foto_novedad_${fotos.length + 1}.jpg`])}
                  >
                    <Camera size={28} />
                    <p>Clic para adjuntar fotos</p>
                    <span>JPG, PNG (máx. 10MB)</span>
                  </div>
                  {errors.fotos && <span style={{ color: 'var(--danger-500)', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.fotos}</span>}
                  {fotos.length > 0 && (
                    <div className="uploaded-files">
                      {fotos.map((f, i) => (
                        <div key={i} className="uploaded-file">
                          <Camera size={12} /> {f}
                          <button type="button" onClick={() => removeFile(setFotos, i)}>×</button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="card" style={{ marginBottom: '20px' }}>
                <div className="card-header">
                  <h3><Video size={16} /> Videos</h3>
                </div>
                <div className="card-body">
                  <div
                    className="upload-zone"
                    onClick={() => addFiles(setVideos, [`video_novedad_${videos.length + 1}.mp4`])}
                  >
                    <Video size={28} />
                    <p>Clic para adjuntar videos</p>
                    <span>MP4, MOV (máx. 50MB)</span>
                  </div>
                  {videos.length > 0 && (
                    <div className="uploaded-files">
                      {videos.map((f, i) => (
                        <div key={i} className="uploaded-file">
                          <Video size={12} /> {f}
                          <button type="button" onClick={() => removeFile(setVideos, i)}>×</button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="card" style={{ marginBottom: '20px' }}>
                <div className="card-header">
                  <h3><FileText size={16} /> Soportes <span className="required">*</span></h3>
                </div>
                <div className="card-body">
                  <div
                    className="upload-zone"
                    onClick={() => addFiles(setSoportes, [`soporte_${soportes.length + 1}.pdf`])}
                  >
                    <FileText size={28} />
                    <p>Remesa e inventario escaneados</p>
                    <span>PDF, JPG, PNG (máx. 10MB)</span>
                  </div>
                  {errors.soportes && <span style={{ color: 'var(--danger-500)', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.soportes}</span>}
                  {soportes.length > 0 && (
                    <div className="uploaded-files">
                      {soportes.map((f, i) => (
                        <div key={i} className="uploaded-file">
                          <FileText size={12} /> {f}
                          <button type="button" onClick={() => removeFile(setSoportes, i)}>×</button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px' }}>
                <AlertTriangle size={16} />
                Registrar Reclamación
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
