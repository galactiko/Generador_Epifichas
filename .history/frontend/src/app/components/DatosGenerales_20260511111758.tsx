type Props = {
  paciente: any;
};

export default function DatosGenerales({ paciente }: Props) {
  if (!paciente) return null;
  return (
    <div>
      <h3>Datos Generales</h3>

      <p>
        <b>NHC:</b> {paciente.NoExpedienteClinico}
      </p>

      <p>
        <b>CUI:</b> {paciente.CUI}
      </p>

      <p>
        <b>Sexo:</b> {paciente.Sexo}
      </p>

      <p>
        <b>Fecha Nacimiento:</b> {paciente.FechaNac}
      </p>

      <p>
        <b>Edad:</b> {paciente.Edad}
      </p>

      <p>
        <b>Nacionalidad:</b> {paciente.Nacionalidad}
      </p>

      <p>
        <b>Pueblo:</b> {paciente.Pueblo}
      </p>

      <p>
        <b>Estado Civil:</b> {paciente.EstadoCivil}
      </p>

      <p>
        <b>Escolaridad:</b> {paciente.Escolaridad}
      </p>

      <hr />
    </div>
  );
}
