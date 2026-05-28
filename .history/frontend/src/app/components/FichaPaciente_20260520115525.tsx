import DatosGenerales from "./DatosGenerales";
import Demografica from "./Demografica";
import Institucional from "./Institucional";
import FactoresRiesgo from "./FactoresRiesgo";
import Laboratorios from "./Laboratorios";
import Tarv from "./Tarv";
import EstadoEpificha from "./EstadoEpificha";

type Props = {
  paciente: any;
  tabActiva: string;
  codigoEpificha: string;
  setCodigoEpificha: any;
  guardarCodigo: any;
  generarPDF: any;
};

export default function FichaPaciente({
  paciente,
  tabActiva,
  codigoEpificha,
  setCodigoEpificha,
  guardarCodigo,
  generarPDF,
}: Props) {
  return (
    <div className="card">
      <h2>Ficha del Paciente</h2>

      <hr />

      {!paciente && (
        <p
          style={{
            color: "#666",
            marginTop: "20px",
            fontSize: "18px",
          }}
        >
          Busque un paciente para comenzar.
        </p>
      )}

      {tabActiva === "identificacion" && <DatosGenerales paciente={paciente} />}

      {tabActiva === "demografica" && <Demografica paciente={paciente} />}

      {tabActiva === "institucional" && <Institucional paciente={paciente} />}

      {tabActiva === "riesgo" && <FactoresRiesgo paciente={paciente} />}

      {tabActiva === "laboratorio" && <Laboratorios paciente={paciente} />}

      {tabActiva === "clasificacion" && <Tarv paciente={paciente} />}

      {tabActiva === "clasificacion" && (
        <EstadoEpificha
          paciente={paciente}
          codigoEpificha={codigoEpificha}
          setCodigoEpificha={setCodigoEpificha}
          guardarCodigo={guardarCodigo}
          generarPDF={generarPDF}
        />
      )}
    </div>
  );
}
