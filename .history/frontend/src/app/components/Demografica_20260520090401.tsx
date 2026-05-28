type Props = {
  paciente: any;
};

export default function Demografica({ paciente }: Props) {
  if (!paciente) return null;

  return (
    <div>
      <h3>Información Demográfica</h3>

      <hr />

      <p>
        <b>Sexo:</b> {paciente.Sexo}
      </p>

      <p>
        <b>Edad:</b> {paciente.Edad}
      </p>

      <p>
        <b>Fecha Nacimiento:</b> {paciente.FechaNacimiento}
      </p>

      <p>
        <b>País:</b> {paciente.Pais2}
      </p>

      <p>
        <b>Nacionalidad:</b> {paciente.Nacionalidad}
      </p>

      <p>
        <b>Estado Civil:</b> {paciente.EstadoCivil}
      </p>

      <p>
        <b>Escolaridad:</b> {paciente.Escolaridad}
      </p>
    </div>
  );
}
