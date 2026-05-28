type Props = {
  paciente: any;
};

export default function Demografica({ paciente }: Props) {
  if (!paciente) return null;

  return (
    <div>
      <h2
        style={{
          marginBottom: "20px",
        }}
      >
        Información Demográfica
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
        }}
      >
        <div className="info-card">
          <span className="info-label">Sexo</span>

          <strong className="info-value">{paciente.Sexo}</strong>
        </div>

        <div className="info-card">
          <span className="info-label">Edad</span>

          <strong className="info-value">{paciente.Edad} años</strong>
        </div>

        <div className="info-card">
          <span className="info-label">País</span>

          <strong className="info-value">{paciente.Pais2}</strong>
        </div>

        <div className="info-card">
          <span className="info-label">Nacionalidad</span>

          <strong className="info-value">{paciente.Nacionalidad}</strong>
        </div>

        <div className="info-card">
          <span className="info-label">Pueblo</span>

          <strong className="info-value">{paciente.Pueblo}</strong>
        </div>

        <div className="info-card">
          <span className="info-label">Estado Civil</span>

          <strong className="info-value">
            {paciente.EstadoCivil || "Sin dato"}
          </strong>
        </div>

        <div className="info-card">
          <span className="info-label">Escolaridad</span>

          <strong className="info-value">
            {paciente.Escolaridad || "Sin dato"}
          </strong>
        </div>
      </div>
    </div>
  );
}
