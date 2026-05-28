type Props = {
  paciente: any;
};

export default function FactoresRiesgo({ paciente }: Props) {
  if (!paciente) return null;
  return (
    <div>
      <h3>Factores de Riesgo</h3>

      <p>
        <b>Drogas:</b> {paciente.Drogas}
      </p>

      <p>
        <b>Transfusión:</b> {paciente.Transfu}
      </p>

      <p>
        <b>Accidentes:</b> {paciente.Acc}
      </p>

      <p>
        <b>Vida Sexual:</b> {paciente.VSexual}
      </p>

      <p>
        <b>Orientación:</b> {paciente.Identifica}
      </p>

      <p>
        <b>Trabajador/a Sexual:</b> {paciente.TrabSex}
      </p>

      <p>
        <b>Sexo por Dinero:</b> {paciente.SexoDinero}
      </p>

      <p>
        <b>PPL:</b> {paciente.PPL}
      </p>

      <hr />
    </div>
  );
}
