type Props = {
  paciente: any;
};

export default function Laboratorios({ paciente }: Props) {
  if (!paciente) return null;

  return (
    <div>
      <h2
        style={{
          marginBottom: "20px",
        }}
      >
        Laboratorios
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
        }}
      >
        {/* CD4 */}

        <div className="metric-card">
          <span className="metric-label">CD4</span>

          <strong className="metric-value">{paciente.CD4 || "—"}</strong>

          <span
            className={
              paciente.CD4 >= 500
                ? "badge badge-success"
                : "badge badge-warning"
            }
          >
            {paciente.CD4 >= 500 ? "Estable" : "Vigilancia"}
          </span>
        </div>

        {/* FECHA CD4 */}

        <div className="info-card">
          <span className="info-label">Fecha CD4</span>

          <strong className="info-value">
            {paciente.FechaRes3 || "Sin dato"}
          </strong>
        </div>

        {/* CARGA VIRAL */}

        <div className="metric-card">
          <span className="metric-label">Carga Viral</span>

          <strong className="metric-value">{paciente.CV || "—"}</strong>

          <span
            className={
              paciente.CV <= 1000 ? "badge badge-success" : "badge badge-danger"
            }
          >
            {paciente.CV <= 1000 ? "Controlada" : "Alta"}
          </span>
        </div>

        {/* FECHA CV */}

        <div className="info-card">
          <span className="info-label">Fecha CV</span>

          <strong className="info-value">
            {paciente.FechaRes4 || "Sin dato"}
          </strong>
        </div>

        {/* FECHA DIAGNÓSTICO */}

        <div className="info-card">
          <span className="info-label">Fecha Diagnóstico</span>

          <strong className="info-value">
            {paciente.FechaDiag || "Sin dato"}
          </strong>
        </div>
      </div>
    </div>
  );
}
