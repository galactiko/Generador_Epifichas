type Props = {
  paciente: any;
};

export default function Tarv({ paciente }: Props) {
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
        Clasificación y TARV
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
        }}
      >
        <div className="info-card">
          <span className="info-label">Fecha Diagnóstico</span>
          <strong className="info-value">
            {paciente.FechaDiag || "Sin dato"}
          </strong>
        </div>

        <div className="info-card">
          <span className="info-label">Paciente Vinculado UAI</span>
          <strong className="info-value">
            {paciente.Vinculado || "Sin dato"}
          </strong>
        </div>

        <div className="info-card">
          <span className="info-label">Fecha Vinculación</span>
          <strong className="info-value">
            {paciente.FechaVinc || "Sin dato"}
          </strong>
        </div>

        <div className="info-card">
          <span className="info-label">Número Carné</span>
          <strong className="info-value">
            {paciente.NumCarne || "Sin dato"}
          </strong>
        </div>

        <div className="info-card">
          <span className="info-label">Nombre UAI</span>
          <strong className="info-value">
            {paciente.NombreServicio1 || "Sin dato"}
          </strong>
        </div>

        <div className="info-card">
          <span className="info-label">TARV</span>
          <strong
            className="info-value"
            style={{
              color: "var(--primary)",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            {paciente.TARV || "Sin dato"}
          </strong>
        </div>

        <div className="info-card">
          <span className="info-label">Fecha TARV</span>
          <strong className="info-value">
            {paciente.FechaTARV || "Sin dato"}
          </strong>
        </div>

        <div className="info-card">
          <span className="info-label">Esquema</span>
          <strong className="info-value">
            {paciente.Esquema || "Sin dato"}
          </strong>
        </div>
      </div>
    </div>
  );
}
