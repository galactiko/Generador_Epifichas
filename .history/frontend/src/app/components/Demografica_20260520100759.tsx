type Props = {
  paciente: any;
};

export default function Demografica({ paciente }: Props) {
  if (!paciente) return null;

  return (
    <div>
      <h2>Información Demográfica</h2>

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
          <b>Sexo</b>
          <p>{paciente.Sexo}</p>
        </div>

        <div className="card">
          <b>Edad</b>
          <p>{paciente.Edad}</p>
        </div>

        <div className="card">
          <b>Fecha Nacimiento</b>
          <p>{paciente.FechaNacimiento}</p>
        </div>

        <div className="card">
          <b>País</b>
          <p>{paciente.Pais2}</p>
        </div>

        <div className="card">
          <b>Nacionalidad</b>
          <p>{paciente.Nacionalidad}</p>
        </div>

        <div className="card">
          <b>Pueblo</b>
          <p>{paciente.Pueblo}</p>
        </div>

        <div className="card">
          <b>Estado Civil</b>
          <p>{paciente.EstadoCivil}</p>
        </div>

        <div className="card">
          <b>Escolaridad</b>
          <p>{paciente.Escolaridad}</p>
        </div>
      </div>
    </div>
  );
}
