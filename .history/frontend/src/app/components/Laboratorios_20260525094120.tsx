type Props = {
  paciente: any;
};

export default function Laboratorios({ paciente }: Props) {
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
        <div
          className="metric-card"
          style={{
            background: "linear-gradient(135deg, #4f46e5, #3b82f6)",
          }}
        >
          <span className="metric-label">CD4</span>

          <strong className="metric-value">{paciente.CD4 || "—"}</strong>

          <span
            className={
              paciente.CD4 >= 500
                ? "badge badge-success"
                : "badge badge-warning"
            }
            style={{
              alignSelf: "flex-start",
              background:
                paciente.CD4 >= 500
                  ? "rgba(255, 255, 255, 0.25)"
                  : "rgba(254, 243, 199, 0.25)",
              color: "white",
            }}
          >
            {paciente.CD4 >= 500 ? "Estable" : "Vigilancia"}
          </span>
        </div>

        {/* FECHA CD4 */}
        <div
          className="info-card"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <span className="info-label">Fecha CD4</span>

          <strong className="info-value">
            {paciente.FechaRes3 || "Sin dato"}
          </strong>
        </div>

        {/* CARGA VIRAL */}
        <div
          className="metric-card"
          style={{
            background: "linear-gradient(135deg, #7c3aed, #ec4899)",
          }}
        >
          <span className="metric-label">Carga Viral</span>

          <strong className="metric-value">{paciente.CV || "—"}</strong>

          <span
            className={
              paciente.CV <= 1000 ? "badge badge-success" : "badge-danger"
            }
            style={{
              alignSelf: "flex-start",
              background:
                paciente.CV <= 1000
                  ? "rgba(255, 255, 255, 0.25)"
                  : "rgba(254, 242, 242, 0.25)",
              color: "white",
              padding: "6px 12px",
              borderRadius: "999px",
              fontSize: "11px",
              fontWeight: 700,
              textTransform: "uppercase",
            }}
          >
            {paciente.CV <= 1000 ? "Controlada" : "Alta"}
          </span>
        </div>

        {/* FECHA CV */}
        <div
          className="info-card"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <span className="info-label">Fecha CV</span>

          <strong className="info-value">
            {paciente.FechaRes4 || "Sin dato"}
          </strong>
        </div>

        {/* FECHA DIAGNÓSTICO */}
        <div
          className="info-card"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <span className="info-label">Fecha Diagnóstico</span>

          <strong className="info-value">
            {paciente.FechaDiag || "Sin dato"}
          </strong>
        </div>

        {/* ÁREA SALUD */}
        <div className="info-card">
          <span className="info-label">Área Salud</span>

          <strong className="info-value">
            {paciente.AreaSalud || "Sin dato"}
          </strong>
        </div>

        {/* DISTRITO */}
        <div className="info-card">
          <span className="info-label">Distrito Salud</span>

          <strong className="info-value">
            {paciente.DistritoSalud || "Sin dato"}
          </strong>
        </div>

        {/* SERVICIO */}
        <div className="info-card">
          <span className="info-label">Servicio Salud</span>

          <strong className="info-value">
            {paciente.NombreServicio1 || "Sin dato"}
          </strong>
        </div>

        {/* TIPO SERVICIO */}
        <div className="info-card">
          <span className="info-label">Tipo Servicio</span>

          <strong className="info-value">
            {paciente.TipoServicio1 || "Sin dato"}
          </strong>
        </div>
      </div>
    </div>
  );
}
