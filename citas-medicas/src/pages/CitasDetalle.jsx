import { useParams, Link } from 'react-router-dom';
import { citasData } from '../data/citas.js';

function CitaDetalle() {
  const { id } = useParams();
  const cita = citasData.find(c => c.id === id);


  if (!cita) {
    return (
      <div className="card">
        <h2>Cita no encontrada</h2>
        <p>La cita con el ID {id} no existe.</p>
        <Link to="/citas">Volver a la lista de citas</Link>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Detalles de la Cita</h2>
      
      <div className="cita-detalle-grid">
        <div className="info-item">
          <strong>🧑 Paciente:</strong>
          <p>{cita.paciente}</p>
        </div>
        <div className="info-item">
          <strong>👨‍⚕️ Doctor:</strong>
          <p>{cita.doctor} ({cita.especialidad})</p>
        </div>
        <div className="info-item">
          <strong>🗓️ Fecha:</strong>
          <p>{cita.fecha}</p>
        </div>
        <div className="info-item">
          <strong>⏰ Hora:</strong>
          <p>{cita.hora}</p>
        </div>
        <div className="info-item">
          <strong>🏥 Consultorio:</strong>
          <p>{cita.consultorio}</p>
        </div>
        <div className="info-item">
          <strong>📋 Estado:</strong>
          <p className={`status status-${cita.estado.split(' ')[0].toLowerCase()}`}>{cita.estado}</p>
        </div>
      </div>
      
      <div className="info-item full-width">
        <strong>Motivo de la consulta:</strong>
        <p>{cita.motivo}</p>
      </div>
      
      <div className="info-item full-width indicaciones">
        <strong>📝 Indicaciones para el paciente:</strong>
        <p>{cita.indicaciones}</p>
      </div>

      <div className="actions">
        <button className="btn btn-primary"><Link to="/citas">Volver a la lista de citas</Link></button>
      </div>
    </div>
  );
}

export default CitaDetalle;