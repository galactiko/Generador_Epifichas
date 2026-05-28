"use client";

// ======================================================
// IMPORTACIONES
// ======================================================

import FichaPaciente from "./components/FichaPaciente";
import HistorialPacientes from "./components/HistorialPacientes";

import {
  FaUser,
  FaHospital,
  FaGlobe,
  FaExclamationTriangle,
  FaFlask,
  FaFileMedical,
  FaHistory,
  FaSearch,
  FaSync,
  FaSave,
  FaCheckCircle,
  FaExclamationCircle,
  FaFilePdf,
} from "react-icons/fa";

// Hook para manejar estados en React
import { useEffect, useState } from "react";

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

export default function HomePage() {
  // ======================================================
  // ESTADOS DEL FORMULARIO
  // ======================================================

  // NHC ingresado por el usuario
  const [nhc, setNhc] = useState("");

  // Resultado completo que devuelve la API
  const [resultado, setResultado] = useState<any>(null);

  // Código de epificha ingresado manualmente
  const [codigoEpificha, setCodigoEpificha] = useState("");
  const [historial, setHistorial] = useState<any[]>([]);
  const [dashboard, setDashboard] = useState<any>(null);
  const [tabActiva, setTabActiva] = useState("identificacion");
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(false);

  // ======================================================
  // PACIENTE ACTUAL
  // ======================================================

  const paciente =
    resultado?.resultados?.length > 0 ? resultado.resultados[0] : null;

  // =====================
  // VALIDACIONES
  // =====================

  const tieneCD4 =
    paciente?.CD4 &&
    Number(paciente?.CD4) > 0 &&
    paciente?.FechaRes3 &&
    paciente?.FechaRes3 !== "Sin dato";

  const tieneCV =
    paciente?.CV &&
    Number(paciente?.CV) > 0 &&
    paciente?.FechaRes4 &&
    paciente?.FechaRes4 !== "Sin dato";

  const tieneCodigoGuardado =
    paciente?.codigo_epificha && paciente?.codigo_epificha.trim() !== "";

  // =====================
  // FLUJO
  // =====================

  const puedeIngresarCodigo = tieneCD4 && tieneCV;

  const pacienteCompleto = tieneCD4 && tieneCV && tieneCodigoGuardado;

  // =====================
  // DEBUG
  // =====================

  console.log("CD4:", paciente?.CD4);
  console.log("Fecha CD4:", paciente?.FechaRes3);

  console.log("CV:", paciente?.CV);
  console.log("Fecha CV:", paciente?.FechaRes4);

  console.log("Código:", codigoEpificha);
  console.log("Código BD:", paciente?.codigo_epificha);

  console.log("Tiene CD4:", tieneCD4);
  console.log("Tiene CV:", tieneCV);
  console.log("Tiene Código Guardado:", tieneCodigoGuardado);

  console.log("Puede ingresar código:", puedeIngresarCodigo);

  console.log("Paciente completo:", pacienteCompleto);

  // ======================================================
  // FUNCIÓN BUSCAR PACIENTE
  // ======================================================

  const buscarPaciente = async () => {
    if (!nhc.trim()) return;
    try {
      setLoading(true);
      const response = await fetch(
        `http://127.0.0.1:8000/buscar-paciente/?nhc=${nhc}`,
      );

      const data = await response.json();
      setResultado(data);
      setTabActiva("identificacion");

      const pac = data.resultados?.length > 0 ? data.resultados[0] : null;
      if (pac) {
        setCodigoEpificha(pac.codigo_epificha || "");
      } else {
        setCodigoEpificha("");
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error("Error buscando paciente:", error);
    }
  };

  // ======================================================
  // CARGAR PACIENTE DESDE HISTORIAL
  // ======================================================

  const cargarPacienteHistorial = async (nhcHistorial: string) => {
    try {
      setLoading(true);
      const response = await fetch(
        `http://127.0.0.1:8000/buscar-paciente/?nhc=${nhcHistorial}`,
      );

      const data = await response.json();
      setResultado(data);
      setTabActiva("identificacion");
      setNhc(nhcHistorial);

      const pac = data.resultados?.length > 0 ? data.resultados[0] : null;
      if (pac) {
        setCodigoEpificha(pac.codigo_epificha || "");
      } else {
        setCodigoEpificha("");
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error("Error cargando historial de paciente:", error);
    }
  };

  // ======================================================
  // LIMPIAR BÚSQUEDA Y PACIENTE
  // ======================================================

  const limpiarBusqueda = () => {
    setNhc("");
    setResultado(null);
    setCodigoEpificha("");
    setTabActiva("identificacion");
  };

  // ======================================================
  // FUNCIÓN GUARDAR CÓDIGO EPIFICHA
  // ======================================================

  const guardarCodigo = async () => {
    try {
      if (!paciente) return;

      const response = await fetch("http://127.0.0.1:8000/guardar-codigo/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nhc: paciente.NoExpedienteClinico,
          codigo_epificha: codigoEpificha,
        }),
      });

      const data = await response.json();
      alert(data.message || "Código guardado con éxito");

      // Recargar historial y dashboard
      cargarHistorial();
      cargarDashboard();

      // Recargar datos del paciente para ver cambios reflejados
      cargarPacienteHistorial(paciente.NoExpedienteClinico);
    } catch (error) {
      console.error("Error guardando código:", error);
    }
  };

  // ======================================================
  // GENERAR PDF
  // ======================================================

  const generarPDF = async () => {
    try {
      if (!paciente) return;

      const url =
        `http://127.0.0.1:8000/generar-pdf/?` +
        `nhc=${paciente.NoExpedienteClinico}` +
        `&estado=${paciente.estado_epificha}` +
        `&cd4=${paciente.CD4 || ""}` +
        `&cv=${paciente.CV || ""}` +
        `&codigo_epificha=${codigoEpificha || paciente.codigo_epificha || ""}`;

      window.open(url, "_blank");
      await fetch("http://127.0.0.1:8000/marcar-completa/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nhc: paciente.NoExpedienteClinico,
        }),
      });

      cargarDashboard();
      cargarPacienteHistorial(paciente.NoExpedienteClinico);
    } catch (error) {
      console.error("Error generando PDF:", error);
    }
  };

  // ======================================================
  // CARGAR HISTORIAL Y DASHBOARD
  // ======================================================

  const cargarHistorial = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/historial-pacientes/",
      );
      const data = await response.json();
      setHistorial(data.resultados || []);
    } catch (error) {
      console.error("Error cargando historial:", error);
    }
  };

  const cargarDashboard = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/dashboard/");
      const data = await response.json();
      setDashboard(data);
    } catch (error) {
      console.error("Error dashboard:", error);
    }
  };

  useEffect(() => {
    cargarHistorial();
    cargarDashboard();
  }, []);

  // ======================================================
  // RENDER PRINCIPAL
  // ======================================================

  return (
    <div className={darkMode ? "app-layout dark" : "app-layout"}>
      {/* ======================================================
          SIDEBAR (MENÚ LATERAL)
          ====================================================== */}
      <aside className="sidebar">
        {/* LOGO CLÍNICA */}

        <div className="sidebar-logo-container">
          <img src="/logo.png" alt="Logo Clínica" className="sidebar-logo" />
        </div>

        <div className="sidebar-title">Secciones</div>

        <div className="sidebar-menu">
          <button
            className={
              tabActiva === "identificacion"
                ? "sidebar-button sidebar-button-active"
                : "sidebar-button"
            }
            onClick={() => setTabActiva("identificacion")}
          >
            <FaUser />
            <span>Identificación</span>
          </button>

          <button
            className={
              tabActiva === "institucional"
                ? "sidebar-button sidebar-button-active"
                : "sidebar-button"
            }
            onClick={() => setTabActiva("institucional")}
          >
            <FaHospital />
            <span>Institucional</span>
          </button>

          <button
            className={
              tabActiva === "demografica"
                ? "sidebar-button sidebar-button-active"
                : "sidebar-button"
            }
            onClick={() => setTabActiva("demografica")}
          >
            <FaGlobe />
            <span>Demografía</span>
          </button>

          <button
            className={
              tabActiva === "riesgo"
                ? "sidebar-button sidebar-button-active"
                : "sidebar-button"
            }
            onClick={() => setTabActiva("riesgo")}
          >
            <FaExclamationTriangle />
            <span>Riesgo</span>
          </button>

          <button
            className={
              tabActiva === "laboratorio"
                ? "sidebar-button sidebar-button-active"
                : "sidebar-button"
            }
            onClick={() => setTabActiva("laboratorio")}
          >
            <FaFlask />
            <span>Laboratorio</span>
          </button>

          <button
            className={
              tabActiva === "clasificacion"
                ? "sidebar-button sidebar-button-active"
                : "sidebar-button"
            }
            onClick={() => setTabActiva("clasificacion")}
          >
            <FaFileMedical />
            <span>Clasificación</span>
          </button>

          <hr
            style={{
              margin: "16px 0",
              border: "none",
              borderTop: "1px solid rgba(88, 48, 224, 0.15)",
            }}
          />

          <button
            className={
              tabActiva === "historial"
                ? "sidebar-button sidebar-button-active"
                : "sidebar-button"
            }
            onClick={() => setTabActiva("historial")}
          >
            <FaHistory />
            <span>Historial</span>
          </button>
        </div>
      </aside>

      {/* ======================================================
          MAIN CONTENT (CONTENIDO CENTRAL)
          ====================================================== */}
      <main className="main-content">
        {/* BARRA SUPERIOR DE BÚSQUEDA */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div className="search-container" style={{ flex: 1 }}>
            <input
              className="input search-input"
              style={{ flex: 1, maxWidth: "420px" }}
              type="text"
              placeholder="Ingrese código de epificha"
              value={nhc}
              onChange={(e) => setNhc(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  buscarPaciente();
                }
              }}
            />

            <button
              className="button btn-purple"
              onClick={buscarPaciente}
              disabled={loading}
              style={{ minWidth: "120px" }}
            >
              <FaSearch />
              <span>{loading ? "Buscando..." : "Buscar"}</span>
            </button>

            <button
              className="button btn-slate"
              onClick={limpiarBusqueda}
              style={{ minWidth: "120px" }}
            >
              <FaSync />
              <span>Limpiar</span>
            </button>
          </div>

          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            title="Alternar tema claro/oscuro"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        {/* CONTENEDOR DE LA FICHA DEL PACIENTE O HISTORIAL */}
        {tabActiva !== "historial" && (
          <FichaPaciente
            paciente={paciente}
            tabActiva={tabActiva}
            codigoEpificha={codigoEpificha}
            setCodigoEpificha={setCodigoEpificha}
            guardarCodigo={guardarCodigo}
            generarPDF={generarPDF}
          />
        )}

        {tabActiva === "historial" && (
          <HistorialPacientes
            historial={historial}
            cargarPacienteHistorial={cargarPacienteHistorial}
          />
        )}
      </main>

      {/* ======================================================
          RIGHT PANEL (PANEL LATERAL DERECHO)
          ====================================================== */}
      <aside className="right-panel">
        {/* TARJETA CÓDIGO DE EPIFICHA */}
        <div
          className="card"
          style={{ display: "flex", flexDirection: "column", gap: "12px" }}
        >
          <h3
            style={{
              color: "var(--primary)",
              fontWeight: 700,
              fontSize: "16px",
              marginBottom: "4px",
            }}
          >
            Código de Epificha
          </h3>
          <input
            className="input"
            type="text"
            placeholder={
              !puedeIngresarCodigo
                ? "Requiere CD4 y Carga Viral"
                : "Ingrese código"
            }
            value={codigoEpificha}
            onChange={(e) => {
              if (puedeIngresarCodigo) {
                setCodigoEpificha(e.target.value);
              }
            }}
            disabled={!paciente || !puedeIngresarCodigo}
            readOnly={!puedeIngresarCodigo}
            style={{
              width: "100%",
              boxSizing: "border-box",

              opacity: !puedeIngresarCodigo ? 0.6 : 1,

              cursor: !puedeIngresarCodigo ? "not-allowed" : "text",

              background: !puedeIngresarCodigo
                ? "rgba(148, 163, 184, 0.12)"
                : "",

              border: !puedeIngresarCodigo
                ? "1px solid rgba(148, 163, 184, 0.25)"
                : "",
            }}
          />
          <button
            className="button btn-purple"
            onClick={guardarCodigo}
            disabled={!paciente || !puedeIngresarCodigo}
            style={{ width: "100%", padding: "10px", marginTop: "4px" }}
          >
            <FaSave />
            <span>Guardar Código</span>
          </button>
          {paciente && !pacienteCompleto && (
            <div
              style={{
                marginTop: "10px",
                padding: "10px",
                borderRadius: "10px",
                background: "#fef3c7",
                color: "#92400e",
                fontSize: "13px",
                fontWeight: 600,
                textAlign: "center",
              }}
            >
              {!puedeIngresarCodigo
                ? "Requiere CD4 y Carga Viral"
                : "Guarde el código para habilitar PDF"}
            </div>
          )}
        </div>

        {/* TARJETA ESTADO ACTUAL */}
        <div
          className="card"
          style={{ display: "flex", flexDirection: "column", gap: "10px" }}
        >
          <h3
            style={{
              color: "var(--primary)",
              fontWeight: 700,
              fontSize: "16px",
              marginBottom: "4px",
            }}
          >
            Estado Actual
          </h3>
          {!paciente ? (
            <div
              style={{
                textAlign: "center",
                color: "var(--text-muted)",
                fontSize: "14px",
                padding: "12px 0",
                fontWeight: 500,
              }}
            >
              Sin epificha seleccionada
            </div>
          ) : (
            <div
              className={
                !pacienteCompleto
                  ? "badge badge-warning"
                  : paciente.estado_epificha === "COMPLETA"
                    ? "badge badge-success"
                    : "badge badge-info"
              }
              style={{
                width: "100%",
                padding: "10px",
                boxSizing: "border-box",
                fontSize: "12px",
                fontWeight: 700,
              }}
            >
              {!pacienteCompleto
                ? "PENDIENTE"
                : paciente.estado_epificha === "COMPLETA"
                  ? "COMPLETA"
                  : "LISTA PARA GENERAR"}
            </div>
          )}
        </div>

        {/* TARJETA COMPLETAS */}
        <div
          className="metric-card-success"
          style={{ display: "flex", flexDirection: "column", gap: "6px" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontWeight: 700,
              fontSize: "15px",
            }}
          >
            <FaCheckCircle />
            <span>Completas</span>
          </div>
          <strong
            style={{
              fontSize: "32px",
              fontWeight: 800,
              lineHeight: 1,
              marginTop: "4px",
            }}
          >
            {dashboard?.completas ?? 3}
          </strong>
        </div>

        {/* TARJETA INCOMPLETAS */}
        <div
          className="metric-card-warning"
          style={{ display: "flex", flexDirection: "column", gap: "6px" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontWeight: 700,
              fontSize: "15px",
            }}
          >
            <FaExclamationCircle />
            <span>Listas para Generar</span>
          </div>
          <strong
            style={{
              fontSize: "32px",
              fontWeight: 800,
              lineHeight: 1,
              marginTop: "4px",
            }}
          >
            {puedeIngresarCodigo && !pacienteCompleto ? 1 : 0}
          </strong>
        </div>

        {/* BOTÓN GENERAR PDF Y BOTÓN FLOTANTE DE AYUDA EN EL FONDO */}
        <div style={{ display: "flex", gap: "10px", marginTop: "auto" }}>
          <button
            className="button btn-purple"
            style={{ flex: 1, padding: "12px", fontSize: "14px" }}
            onClick={generarPDF}
            disabled={!paciente || !pacienteCompleto}
          >
            <FaFilePdf />
            <span>Generar PDF</span>
          </button>
          <button
            className="theme-toggle"
            style={{
              width: "46px",
              height: "46px",
              borderRadius: "50%",
              fontWeight: 800,
              fontSize: "16px",
              background: "#4f46e5",
              color: "white",
              border: "none",
              boxShadow: "0 4px 10px rgba(79, 70, 229, 0.3)",
            }}
            onClick={() =>
              alert(
                "Ayuda del Sistema:\n\n1. Ingrese el código (NHC) del paciente en la barra superior y pulse Buscar.\n2. Navegue por las secciones en el lateral izquierdo para verificar la información.\n3. Introduzca el Código de Epificha en el panel derecho y pulse Guardar Código.\n4. Si el paciente cuenta con CD4, Carga Viral y Código de Epificha, su estado cambiará a COMPLETA.\n5. Pulse Generar PDF para abrir e imprimir el documento oficial.",
              )
            }
          >
            ?
          </button>
        </div>
      </aside>
    </div>
  );
}
