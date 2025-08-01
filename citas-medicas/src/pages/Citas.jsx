import { Link } from 'react-router-dom';

function Citas() {
  return (
    <div className="card">
      <h1>Lista de Citas Médicas 🗓️</h1>
      <ul>
        <li><Link to="/cita/1">Cita con Dr. House - ID: 1</Link></li>
        <li><Link to="/cita/2">Cita con Dra. Grey - ID: 2</Link></li>
        <li><Link to="/cita/3">Cita con Dr. Strange - ID: 3</Link></li>
      </ul>
    </div>
  );
}
export default Citas;