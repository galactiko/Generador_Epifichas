type Props = {
  paciente: any;
};

export default function DatosGenerales({ paciente }: Props) {
  if (!paciente) return null;

  return (
    <div>
      <h2
        style={{
          marginBottom: "20px",
        }}
      >
        Identificación
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
        }}
      >
        <div className="info-card">
          <span className="info-label">NHC</span>

          <strong className="info-value">{paciente.NoExpedienteClinico}</strong>
        </div>

        <div className="info-card">
          <span className="info-label">CUI</span>

          <strong className="info-value">{paciente.CUI}</strong>
        </div>

        <div className="info-card">
          <span className="info-label">CUI Madre</span>

          <strong className="info-value">
            {paciente.CUIMadre || "Sin dato"}
          </strong>
        </div>

        <div className="info-card">
          <span className="info-label">Código Construido</span>

          <strong className="info-value">{paciente.CodigoConstruido}</strong>
        </div>

        <div className="info-card">
          <span className="info-label">No. Ficha</span>

          <strong className="info-value">
            {paciente.NoFicha || "Pendiente"}
          </strong>
        </div>
      </div>
    </div>
  );
}
