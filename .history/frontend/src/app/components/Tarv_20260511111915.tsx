type Props = {
  paciente: any;
};

export default function Tarv({ paciente }: Props) {
  if (!paciente) return null;
  return (
    <div>
      <h3>TARV</h3>

      <p>
        <b>TARV:</b> {paciente.TARV}
      </p>

      <p>
        <b>Fecha TARV:</b> {paciente.FechaTARV}
      </p>

      <p>
        <b>Esquema:</b> {paciente.Esquema}
      </p>

      <hr />
    </div>
  );
}
