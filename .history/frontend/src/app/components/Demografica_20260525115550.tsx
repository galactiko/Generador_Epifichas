type Props = {
  paciente: any;
};

export default function Demografica({ paciente }: Props) {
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
        Información Demográfica
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
        }}
      >
        {/* SEXO */}
        <div className="info-card">
          <span className="info-label">Sexo</span>

          <strong className="info-value">{paciente.Sexo || "Sin dato"}</strong>
        </div>

        {/* FECHA NACIMIENTO */}
        <div className="info-card">
          <span className="info-label">Fecha de Nacimiento</span>

          <strong className="info-value">
            {paciente.FechaNac || "Sin dato"}
          </strong>
        </div>

        {/* PAÍS NACIMIENTO */}
        <div className="info-card">
          <span className="info-label">País de Nacimiento</span>

          <strong className="info-value">
            {paciente.PaisNacimiento || "Sin dato"}
          </strong>
        </div>

        {/* DEPTO NACIMIENTO */}
        <div className="info-card">
          <span className="info-label">Departamento de Nacimiento</span>

          <strong className="info-value">
            {paciente.DeptoNacimiento || "Sin dato"}
          </strong>
        </div>

        {/* MUNICIPIO NACIMIENTO */}
        <div className="info-card">
          <span className="info-label">Municipio de Nacimiento</span>

          <strong className="info-value">
            {paciente.MunicipioNacimiento || "Sin dato"}
          </strong>
        </div>

        {/* PAÍS RESIDENCIA */}
        <div className="info-card">
          <span className="info-label">País de Residencia</span>

          <strong className="info-value">
            {paciente.PaisResidencia || "Sin dato"}
          </strong>
        </div>

        {/* DEPTO RESIDENCIA */}
        <div className="info-card">
          <span className="info-label">Departamento de Residencia</span>

          <strong className="info-value">
            {paciente.DeptoResidencia || "Sin dato"}
          </strong>
        </div>

        {/* MUNICIPIO RESIDENCIA */}
        <div className="info-card">
          <span className="info-label">Municipio de Residencia</span>

          <strong className="info-value">
            {paciente.MunicipioResidencia || "Sin dato"}
          </strong>
        </div>

        {/* NACIONALIDAD */}
        <div className="info-card">
          <span className="info-label">Nacionalidad</span>

          <strong className="info-value">
            {paciente.Nacionalidad || "Sin dato"}
          </strong>
        </div>

        {/* PUEBLO */}
        <div className="info-card">
          <span className="info-label">Pueblo</span>

          <strong className="info-value">
            {paciente.Pueblo || "Sin dato"}
          </strong>
        </div>

        {/* ESTADO CIVIL */}
        <div className="info-card">
          <span className="info-label">Estado Civil</span>

          <strong className="info-value">
            {paciente.EstadoCivil || "Sin dato"}
          </strong>
        </div>

        {/* ESCOLARIDAD */}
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
