type Props = {
  paciente: any;
};

export default function Laboratorios({ paciente }: Props) {
  if (!paciente) return null;

  return (
    <div>
      <h2>Laboratorios</h2>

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
          <b>CD4</b>
          <h1>{paciente.CD4 || "Sin dato"}</h1>
        </div>

        <div className="card">
          <b>Fecha CD4</b>
          <p>{paciente.FechaRes3}</p>
        </div>

        <div className="card">
          <b>Carga Viral</b>
          <h1>{paciente.CV || "Sin dato"}</h1>
        </div>

        <div className="card">
          <b>Fecha CV</b>
          <p>{paciente.FechaRes4}</p>
        </div>

        <div className="card">
          <b>Fecha Diagnóstico</b>
          <p>{paciente.FechaDiag}</p>
        </div>
      </div>
    </div>
  );
}
