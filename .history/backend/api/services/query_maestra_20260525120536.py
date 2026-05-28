def obtener_query_maestra(lista_nhc, fecha_inicio=None, fecha_fin=None):
    nhcs_para_sql = ", ".join([f"'{n}'" for n in lista_nhc])

    query = f"""
    DECLARE @FechaInicio AS DATE = '{fecha_inicio}'
    DECLARE @FechaFin    AS DATE = '{fecha_fin}'

    SELECT 
        -- IDENTIFICACIÓN
        I.NHC AS NoExpedienteClinico,
        '' AS NoFicha,
        REPLACE(B.Cedula, ' ', '') AS CUI,
        '' AS CUIMadre,
        SUBSTRING(IdMangua, 1, LEN(IdMangua) - 2) AS CodigoConstruido,

        -- NOTIFICACIÓN
        CONVERT(VARCHAR, Fecha1Visita, 103) AS FechaNoti,
        'Guatemala' AS Depto1,
        'Guatemala' AS Municipio1,
        'Guatemala Central' AS AreaSalud,
        'Zona 1' AS DistritoSalud,
        'Hospital General San Juan de Dios' AS NombreServicio1,
        'UAI (Unidad de Atención Integral)' AS TipoServicio1,
        'Sujey García' AS Responsable,
        'Digitadora' AS Cargo,

        -- DEMOGRÁFICOS

CASE
    WHEN B.IdGenero IN (1,3)
    THEN 'Hombre'
    ELSE 'Mujer'
END AS Sexo,

CONVERT(
    VARCHAR,
    B.FechaNacimiento,
    103
) AS FechaNac,

DATEDIFF(
    YEAR,
    B.FechaNacimiento,
    GETDATE()
) AS Edad,

-- NACIMIENTO

dbo.fn_ObtieneNomPais(
    B.PaisNacimiento
) AS Pais1,

ISNULL(
    UPPER(
        dbo.fn_ObtieneNomDepto(
            B.DepartamentoNacimiento
        )
    ),
    ''
) AS DeptoNacimiento,

ISNULL(
    dbo.fn_ObtieneNomMun(
        B.MunicipioNacimiento
    ),
    ''
) AS MunicipioNacimiento,

-- RESIDENCIA

ISNULL(
    dbo.fn_ObtieneNomPais(
        B.PaisResidencia
    ),
    ''
) AS Pais2,

ISNULL(
    UPPER(
        dbo.fn_ObtieneNomDepto(
            B.DepartamentoResidencia
        )
    ),
    ''
) AS Depto2,

ISNULL(
    dbo.fn_ObtieneNomMun(
        B.MunicipioResidencia
    ),
    ''
) AS Municipio2,

-- NACIONALIDAD

CASE
    WHEN B.PaisNacimiento = 1 THEN 'Guatemalteco/a'
    WHEN B.PaisNacimiento = 2 THEN 'Beliceño/a'
    WHEN B.PaisNacimiento = 3 THEN 'Salvadoreño/a'
    WHEN B.PaisNacimiento = 4 THEN 'Hondureño/a'
    WHEN B.PaisNacimiento = 5 THEN 'Nicaragüense'
    WHEN B.PaisNacimiento = 6 THEN 'Costaricense'
    WHEN B.PaisNacimiento = 7 THEN 'Panameño/a'
    WHEN B.PaisNacimiento = 8 THEN 'Mexicano/a'
    ELSE 'Otro'
END AS Nacionalidad,
        CASE WHEN B.Etnia = 1 THEN 'Ladino/Mestizo'
             WHEN B.Etnia = 2 THEN 'Maya'
             ELSE 'Otra' END AS Pueblo,

        ISNULL((SELECT TOP 1 dbo.fn_ObtieneEstadoCivil(SD.EstadoCivil)
            FROM PAC_SOCIODEMOG SD 
            WHERE SD.IdPaciente = I.IdPaciente 
            ORDER BY SD.IdPacSociodemog DESC), '') AS EstadoCivil,

        ISNULL((SELECT TOP 1 dbo.fn_ObtieneNivelEducativo(SD.NivelEducativo)
            FROM PAC_SOCIODEMOG SD 
            WHERE SD.IdPaciente = I.IdPaciente 
            ORDER BY SD.IdPacSociodemog DESC), '') AS Escolaridad,

        CASE
    WHEN (
        SELECT TOP (1) GrupoVulnerabilidad
        FROM PAC_CONDUCTARIESGO
        WHERE IdPaciente = I.IdPaciente
        AND GrupoVulnerabilidad = 4
        ORDER BY FechaConductaRiesgo DESC
    ) IS NOT NULL
    THEN 'Si'
    ELSE 'No'
END AS Emb,
        CASE
    WHEN (
        SELECT TOP (1) MotivoBaja
        FROM PAC_BAJA AS BAJA
        WHERE BAJA.IdPaciente = I.IdPaciente
        AND BAJA.MotivoBaja = 3
        ORDER BY BAJA.IdBaja DESC
    ) IS NOT NULL
    THEN 'Muerto'
    ELSE 'Vivo'
END AS Condicion,
        ISNULL(
    (
        SELECT TOP (1)
        CONVERT(VARCHAR, BAJA.FechaBaja, 103)
        FROM PAC_BAJA AS BAJA
        WHERE BAJA.IdPaciente = I.IdPaciente
        AND BAJA.MotivoBaja = 3
        ORDER BY BAJA.IdBaja DESC
    ),
    ''
) AS FechaMuerte,
        CASE
    WHEN (
        SELECT TOP (1) COND.UDVP
        FROM PAC_CONDUCTARIESGO AS COND
        WHERE COND.IdPaciente = I.IdPaciente
        AND COND.UDVP = 1
        ORDER BY COND.UDVP DESC
    ) IS NOT NULL
    THEN 'Si'
    ELSE 'No'
END AS Drogas,
        'No' AS Transfu,
        'No' AS Acc,
        CASE
    WHEN (
        SELECT TOP (1) V.AbusoSexual
        FROM PAC_VIDASEXUAL AS V
        WHERE V.IdPaciente = I.IdPaciente
        AND V.AbusoSexual = 1
        ORDER BY V.AbusoSexual DESC
    ) IS NOT NULL
    THEN 'Si'
    ELSE 'No'
END AS VSexual,

        CASE 

    WHEN B.IdGenero = 3 THEN 'Transexual'

    WHEN (
        SELECT TOP 1 OrientacionSexual
        FROM PAC_VIDASEXUAL
        WHERE IdPaciente = I.IdPaciente
        AND OrientacionSexual = 2
        ORDER BY FechaVidaSexual DESC
    ) IS NOT NULL
    THEN 'Gay/Homosexual'

    WHEN (
        SELECT TOP 1 OrientacionSexual
        FROM PAC_VIDASEXUAL
        WHERE IdPaciente = I.IdPaciente
        AND OrientacionSexual = 3
        ORDER BY FechaVidaSexual DESC
    ) IS NOT NULL
    THEN 'Bisexual'

    WHEN (
        SELECT TOP 1 OrientacionSexual
        FROM PAC_VIDASEXUAL
        WHERE IdPaciente = I.IdPaciente
        AND OrientacionSexual = 4
        ORDER BY FechaVidaSexual DESC
    ) IS NOT NULL
    THEN 'Transexual'

    WHEN (
        SELECT TOP 1 OrientacionSexual
        FROM PAC_VIDASEXUAL
        WHERE IdPaciente = I.IdPaciente
        AND OrientacionSexual = 1
        ORDER BY FechaVidaSexual DESC
    ) IS NOT NULL
    THEN 'Heterosexual'

    ELSE 'Sin Datos'

END AS Identifica,
        CASE
    WHEN (
        SELECT TOP (1) GrupoVulnerabilidad
        FROM PAC_CONDUCTARIESGO
        WHERE IdPaciente = I.IdPaciente
        AND GrupoVulnerabilidad = 5
        ORDER BY FechaConductaRiesgo DESC
    ) IS NOT NULL
    THEN 'Si'
    ELSE 'No'
END AS TrabSex,
        CASE
    WHEN (
        SELECT TOP (1) IntercambioPorSexo
        FROM PAC_VIDASEXUAL
        WHERE IdPaciente = I.IdPaciente
        AND IntercambioPorSexo = 1
        ORDER BY FechaVidaSexual DESC
    ) IS NOT NULL
    THEN 'Si'
    ELSE 'No'
END AS SexoDinero,
        CASE
    WHEN (
        SELECT TOP (1) PrivadoLibertad
        FROM PAC_CONDUCTARIESGO
        WHERE IdPaciente = I.IdPaciente
        ORDER BY FechaConductaRiesgo DESC
    ) = 1
    THEN 'Si'
    ELSE 'No'
END AS PPL,

        -- PRUEBAS 1
        'Reactivo' AS Resultado1,
        CONVERT(VARCHAR, Fecha1Visita, 103) AS FechaRes1,
        'CFLAG' AS ServicioS1,
        'Si' AS RecibeR1,
        'Hospital General San Juan de Dios' AS AreaS1,

        -- PRUEBAS 2
        'Reactivo' AS Resultado2,
        CONVERT(VARCHAR, Fecha1Visita, 103) AS FechaRes2,
        'CFLAG' AS ServicioS2,
        'Si' AS RecibeR2,
        'Hospital General San Juan de Dios' AS AreaS2,

        -- PRIR (vacíos, se llenan manual)
        '' AS PruebaPRIR,
        '' AS Porque_PRIR,
        '' AS ResultadoPRIR,
        '' AS ResPRIRRITA,
        '' AS Servicio_PRIR,
        '' AS ResPRIR,
        '' AS AreaSPRIR,
        '' AS DistritoSPRIR,
        '' AS ServicioSSPRIR,

        -- CD4
        ISNULL((SELECT TOP 1 CONVERT(VARCHAR, AE.CD4)
            FROM ANA_ESPECIAL AE
            WHERE AE.IdPaciente = I.IdPaciente AND AE.CD4 IS NOT NULL
            ORDER BY AE.FechaAnalitica ASC), '') AS CD4,

        ISNULL((SELECT TOP 1 CONVERT(VARCHAR, AE.FechaAnalitica, 103)
            FROM ANA_ESPECIAL AE
            WHERE AE.IdPaciente = I.IdPaciente
            ORDER BY AE.FechaAnalitica ASC), '') AS FechaRes3,

        'CFLAG' AS ServicioS3,
        'Si' AS RecibioR3,
        'Hospital General San Juan de Dios' AS AreaS3,

        -- CARGA VIRAL
        ISNULL((SELECT TOP 1 AE.VIHCVbDNA
            FROM ANA_ESPECIAL AE
            WHERE AE.IdPaciente = I.IdPaciente AND AE.VIHCVbDNA IS NOT NULL
            ORDER BY AE.FechaAnalitica ASC), '') AS CV,

        ISNULL((SELECT TOP 1 CONVERT(VARCHAR, AE.FechaAnalitica, 103)
            FROM ANA_ESPECIAL AE
            WHERE AE.IdPaciente = I.IdPaciente
            ORDER BY AE.FechaAnalitica ASC), '') AS FechaRes4,

        'CFLAG' AS ServicioS4,
        'Si' AS RecibioR4,
        'Hospital General San Juan de Dios' AS AreaS4,

        -- DIAGNÓSTICO
        CONVERT(VARCHAR, Fecha1Visita, 103) AS FechaDiag,

        -- VINCULACIÓN
        'Si' AS Vinculado,
        ISNULL((SELECT TOP 1 CONVERT(VARCHAR, S.FechaOrientacion, 103)
            FROM PAC_SITUACIONVIH S
            WHERE S.IdPaciente = I.IdPaciente
            ORDER BY S.FechaSituacionVIH DESC), '') AS FechaVinc,

        -- OTROS
        I.NHC AS NumCarne,
        'UAI Central' AS NomUAI,

        -- TARV
        CASE 
            WHEN EXISTS (SELECT 1 FROM BDFarmacia.dbo.ControlARV WHERE NHC = I.NHC)
            THEN 'Si' ELSE 'No' END AS TARV,

        ISNULL((SELECT TOP 1 CONVERT(VARCHAR, FechaEntrega, 103)
            FROM BDFarmacia.dbo.ControlARV
            WHERE NHC = I.NHC
            ORDER BY FechaEntrega ASC), '') AS FechaTARV,

        ISNULL((SELECT TOP 1 BDFarmacia.dbo.fn_ObtieneEsquema(IdEsquema)
            FROM BDFarmacia.dbo.ControlARV
            WHERE NHC = I.NHC
            ORDER BY FechaEntrega DESC), '') AS Esquema

    FROM PAC_ID I
    LEFT JOIN PAC_BASALES B ON B.IdPaciente = I.IdPaciente

    WHERE I.NHC IN ({nhcs_para_sql})

    ORDER BY I.NHC ASC
    """
    return query
