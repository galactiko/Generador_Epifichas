type Props = {
  paciente: any;
};

export default function Institucional({ paciente }: Props) {
  if (!paciente) return null;

  return (
    <div>
      <h2>Información Institucional</h2>

      <hr />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        <div className="card">
          <b>Fecha Notificación</b>
          <p>{paciente.FechaNoti}</p>
        </div>

        <div className="card">
          <b>Departamento</b>
          <p>{paciente.Depto1}</p>
        </div>

        <div className="card">
          <b>Municipio</b>
          <p>{paciente.Municipio1}</p>
        </div>

        <div className="card">
          <b>Área Salud</b>
          <p>{paciente.AreaSalud}</p>
        </div>

        <div className="card">
          <b>Distrito Salud</b>
          <p>{paciente.DistritoSalud}</p>
        </div>

        <div className="card">
          <b>Servicio Salud</b>
          <p>{paciente.NombreServicio1}</p>
        </div>

        <div className="card">
          <b>Tipo Servicio</b>
          <p>{paciente.TipoServicio1}</p>
        </div>

        <div className="card">
          <b>Responsable</b>
          <p>{paciente.Responsable}</p>
        </div>

        <div className="card">
          <b>Cargo</b>
          <p>{paciente.Cargo}</p>
        </div>
      </div>
    </div>
  );
}
