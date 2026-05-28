type Props = {
  paciente: any;
};

export default function DatosGenerales({ paciente }: Props) {
  if (!paciente) return null;

  return (
    <div>
      <h2>Identificación</h2>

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
          <b>NHC</b>
          <p>{paciente.NoExpedienteClinico}</p>
        </div>

        <div className="card">
          <b>CUI</b>
          <p>{paciente.CUI}</p>
        </div>

        <div className="card">
          <b>CUI Madre</b>
          <p>{paciente.CUIMadre || "Sin dato"}</p>
        </div>

        <div className="card">
          <b>Código Construido</b>
          <p>{paciente.CodigoConstruido}</p>
        </div>

        <div className="card">
          <b>No. Ficha</b>
          <p>{paciente.NoFicha || "Pendiente"}</p>
        </div>
      </div>
    </div>
  );
}
