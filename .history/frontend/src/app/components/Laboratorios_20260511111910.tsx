type Props = {
  paciente: any;
};

export default function Laboratorios({ paciente }: Props) {
  if (!paciente) return null;
  return (
    <div>
      <h3>Laboratorios</h3>

      <p>
        <b>CD4:</b> {paciente.CD4}
      </p>

      <p>
        <b>Fecha CD4:</b> {paciente.FechaRes3}
      </p>

      <p>
        <b>Carga Viral:</b> {paciente.CV}
      </p>

      <p>
        <b>Fecha CV:</b> {paciente.FechaRes4}
      </p>

      <p>
        <b>Fecha Diagnóstico:</b> {paciente.FechaDiag}
      </p>

      <hr />
    </div>
  );
}
