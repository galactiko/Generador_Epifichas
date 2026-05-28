type Props = {
  tabActiva: string;
  setTabActiva: any;
};

export default function Tabs({ tabActiva, setTabActiva }: Props) {
  return (
    <div className="search-container">
      <button
        className={
          tabActiva === "identificacion" ? "button button-active" : "button"
        }
        onClick={() => setTabActiva("identificacion")}
      >
        Identificación
      </button>

      <button
        className={
          tabActiva === "institucional" ? "button button-active" : "button"
        }
        onClick={() => setTabActiva("institucional")}
      >
        Institucional
      </button>

      <button
        className={
          tabActiva === "demografica" ? "button button-active" : "button"
        }
        onClick={() => setTabActiva("demografica")}
      >
        Demográfica
      </button>

      <button
        className={tabActiva === "riesgo" ? "button button-active" : "button"}
        onClick={() => setTabActiva("riesgo")}
      >
        Riesgo
      </button>

      <button
        className={
          tabActiva === "laboratorio" ? "button button-active" : "button"
        }
        onClick={() => setTabActiva("laboratorio")}
      >
        Laboratorio
      </button>

      <button
        className={
          tabActiva === "clasificacion" ? "button button-active" : "button"
        }
        onClick={() => setTabActiva("clasificacion")}
      >
        Clasificación
      </button>
    </div>
  );
}
