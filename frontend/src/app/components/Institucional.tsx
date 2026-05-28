type Props = {
  paciente: any;
};

export default function Institucional({ paciente }: Props) {
  if (!paciente) return null;

  return (
    <div className="animate-fade-in-up">
      <h2
        style={{
          fontSize: "18px",
          fontWeight: 700,
          color: "var(--primary)",
          marginBottom: "20px",
        }}
      >
        Información Institucional
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
        }}
      >
        <div className="info-card">
          <span className="info-label">Fecha Notificación</span>
          <strong className="info-value">
            {paciente.FechaNoti || "Sin dato"}
          </strong>
        </div>

        <div className="info-card">
          <span className="info-label">Departamento</span>
          <strong className="info-value">
            {paciente.Depto1 || "Sin dato"}
          </strong>
        </div>

        <div className="info-card">
          <span className="info-label">Municipio</span>
          <strong className="info-value">
            {paciente.Municipio1 || "Sin dato"}
          </strong>
        </div>

        <div className="info-card">
          <span className="info-label">Área Salud</span>
          <strong className="info-value">
            {paciente.AreaSalud || "Sin dato"}
          </strong>
        </div>

        <div className="info-card">
          <span className="info-label">Distrito Salud</span>
          <strong className="info-value">
            {paciente.DistritoSalud || "Sin dato"}
          </strong>
        </div>

        <div className="info-card">
          <span className="info-label">Servicio Salud</span>
          <strong className="info-value">
            {paciente.NombreServicio1 || "Sin dato"}
          </strong>
        </div>

        <div className="info-card">
          <span className="info-label">Tipo Servicio</span>
          <strong className="info-value">
            {paciente.TipoServicio1 || "Sin dato"}
          </strong>
        </div>

        <div className="info-card">
          <span className="info-label">Responsable</span>
          <strong className="info-value">
            {paciente.Responsable || "Sin dato"}
          </strong>
        </div>

        <div className="info-card">
          <span className="info-label">Cargo</span>
          <strong className="info-value">{paciente.Cargo || "Sin dato"}</strong>
        </div>
      </div>
    </div>
  );
}
