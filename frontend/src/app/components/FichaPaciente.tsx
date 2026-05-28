import DatosGenerales from "./DatosGenerales";
import Demografica from "./Demografica";
import Institucional from "./Institucional";
import FactoresRiesgo from "./FactoresRiesgo";
import Laboratorios from "./Laboratorios";
import Tarv from "./Tarv";
import { FaRegFileAlt } from "react-icons/fa";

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
  
  // Si no hay un paciente cargado, mostramos el estado vacío premium exactamente igual a la imagen
  if (!paciente) {
    return (
      <div 
        className="card empty-state-container animate-fade-in-up" 
        style={{ 
          flex: 1, 
          display: "flex", 
          flexDirection: "column", 
          alignItems: "center", 
          justifyContent: "center",
          minHeight: "420px"
        }}
      >
        <FaRegFileAlt className="empty-state-icon" />
        <p className="empty-state-text">
          Ingrese un código para visualizar la epificha
        </p>
      </div>
    );
  }

  return (
    <div className="card animate-fade-in-up" style={{ minHeight: "420px" }}>
      <h2 
        style={{ 
          color: "var(--primary)", 
          fontWeight: 700, 
          fontSize: "20px", 
          borderBottom: "1px solid var(--border-color)", 
          paddingBottom: "12px", 
          marginBottom: "20px" 
        }}
      >
        Ficha del Paciente
      </h2>

      {tabActiva === "identificacion" && <DatosGenerales paciente={paciente} />}

      {tabActiva === "demografica" && <Demografica paciente={paciente} />}

      {tabActiva === "institucional" && <Institucional paciente={paciente} />}

      {tabActiva === "riesgo" && <FactoresRiesgo paciente={paciente} />}

      {tabActiva === "laboratorio" && <Laboratorios paciente={paciente} />}

      {tabActiva === "clasificacion" && <Tarv paciente={paciente} />}
    </div>
  );
}
