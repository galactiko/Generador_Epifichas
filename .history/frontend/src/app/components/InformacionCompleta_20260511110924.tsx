type Props = {
  paciente: any;
};

export default function InformacionCompleta({ paciente }: Props) {
  return (
    <div>
      <h3>Información Completa</h3>

      <hr />

      {Object.entries(paciente).map(([key, value]) => (
        <p key={key}>
          <b>{key}:</b> {String(value)}
        </p>
      ))}

      <hr />
    </div>
  );
}
