const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");

const root = process.env.KIVO_TEST_BUILD;

assert.ok(root, "KIVO_TEST_BUILD no configurado");

const {
  generarRequisitos,
  evaluarGarante,
  obtenerDecisionGarante,
  validarDecisionGarante,
} = require(
  path.join(root, "requisitos/requisitos.engine.js")
);

const {
  obtenerPerfilDemo,
} = require(
  path.join(root, "requisitos/requisitos.mock.js")
);

const {
  EXPEDIENTES_DEMO,
  obtenerExpedienteDemo,
  solicitudesDemo,
  buscarSolicitudesDemo,
  formatoMonto,
  formatoPlazo,
} = require(
  path.join(root, "expediente/expediente.mock.js")
);

function perfil(cambios = {}) {
  return {
    solicitudId: "TEST-001",
    actividad: "INDEPENDIENTE",
    segundaActividad: false,
    vivienda: "PROPIA",
    edad: 30,
    antiguedadLaboralMeses: 24,
    pasivos: [],
    patrimonio: {
      vehiculo: false,
      documentoPorCobrar: false,
      otros: false,
    },
    garante: {
      requerido: false,
      motivos: [],
    },
    ...cambios,
  };
}

function items(p) {
  return generarRequisitos(p)
    .flatMap(grupo => grupo.requisitos);
}

function categoria(p, cat) {
  return items(p).filter(
    item => item.categoria === cat
  );
}

function codigos(p, cat) {
  return categoria(p, cat)
    .map(item => item.codigo)
    .sort();
}

// ==================================================
// ACTIVIDAD ECONOMICA
// ==================================================

test("T01 - Cuatro requisitos generales obligatorios", () => {
  for (const actividad of [
    "ASALARIADO",
    "INDEPENDIENTE",
  ]) {
    const generales = categoria(
      perfil({ actividad }),
      "GEN"
    );

    assert.equal(generales.length, 4);

    assert.deepEqual(
      generales.map(item => item.codigo),
      ["GEN-01", "GEN-02", "GEN-03", "GEN-04"]
    );

    assert.ok(generales.every(
      item =>
        item.aplicabilidad === "OBLIGATORIO" &&
        item.seleccionado
    ));
  }
});

test("T02 - Asalariado genera cuatro requisitos", () => {
  const p = perfil({ actividad: "ASALARIADO" });

  assert.equal(categoria(p, "ASA").length, 4);
  assert.equal(categoria(p, "IND").length, 0);

  const gestora = items(p).find(
    item => item.codigo === "ASA-03"
  );

  assert.deepEqual(gestora.alternativas, [
    "Extracto actualizado de la Gestora",
    "Certificado laboral",
  ]);
});

test("T03 - Independiente genera seis requisitos", () => {
  const p = perfil();

  assert.equal(categoria(p, "IND").length, 6);
  assert.equal(categoria(p, "ASA").length, 0);
});

test("T04 - Segunda actividad aplica a ambos perfiles", () => {
  for (const actividad of [
    "ASALARIADO",
    "INDEPENDIENTE",
  ]) {
    assert.equal(categoria(
      perfil({
        actividad,
        segundaActividad: true,
      }),
      "SEG"
    ).length, 3);
  }
});

test("T05 - Sin segunda actividad no genera SEG", () => {
  assert.equal(categoria(
    perfil({ segundaActividad: false }),
    "SEG"
  ).length, 0);
});

// ==================================================
// VIVIENDA
// ==================================================

test("T06 - Vivienda propia", () => {
  const p = perfil({ vivienda: "PROPIA" });

  assert.deepEqual(codigos(p, "VIV"), [
    "VIV-01",
  ]);

  assert.equal(
    categoria(p, "VIV")[0].alternativas.length,
    5
  );
});

test("T07 - Vivienda familiar", () => {
  const p = perfil({ vivienda: "FAMILIAR" });

  assert.deepEqual(codigos(p, "VIV"), [
    "VIV-02",
  ]);

  assert.equal(
    categoria(p, "VIV")[0].alternativas.length,
    3
  );
});

test("T08 - Vivienda en alquiler", () => {
  const p = perfil({ vivienda: "ALQUILER" });

  assert.deepEqual(codigos(p, "VIV"), [
    "VIV-03",
  ]);

  assert.ok(
    evaluarGarante(p).motivos.includes("VIVIENDA")
  );
});

test("T09 - Vivienda en anticretico", () => {
  const p = perfil({
    vivienda: "ANTICRETICO",
  });

  assert.deepEqual(codigos(p, "VIV"), [
    "VIV-04",
  ]);

  assert.ok(
    evaluarGarante(p).motivos.includes("VIVIENDA")
  );
});

// ==================================================
// PASIVOS Y PATRIMONIO
// ==================================================

test("T10 - Dos requisitos por cada prestamo vigente", () => {
  const p = perfil({
    pasivos: [
      { id: "P1", entidad: "Banco A" },
      { id: "P2", entidad: "Banco B" },
      { id: "P3", entidad: "Banco C" },
    ],
  });

  const docs = categoria(p, "PAS");

  assert.equal(docs.length, 6);

  for (const pasivo of p.pasivos) {
    const asociados = docs.filter(
      item => item.id.endsWith(`:${pasivo.id}`)
    );

    assert.equal(asociados.length, 2);

    assert.ok(asociados.every(
      item => item.descripcion.includes(
        pasivo.entidad
      )
    ));
  }
});

test("T11 - Vehiculo declarado", () => {
  const p = perfil({
    patrimonio: {
      vehiculo: true,
      documentoPorCobrar: false,
      otros: false,
    },
  });

  assert.deepEqual(codigos(p, "PAT"), [
    "PAT-01",
  ]);

  assert.deepEqual(
    categoria(p, "PAT")[0].alternativas,
    ["RUAT", "Documento de compraventa"]
  );
});

test("T12 - Documento por cobrar declarado", () => {
  const p = perfil({
    patrimonio: {
      vehiculo: false,
      documentoPorCobrar: true,
      otros: false,
    },
  });

  assert.deepEqual(codigos(p, "PAT"), [
    "PAT-02",
  ]);
});

test("T13 - Patrimonio combinado", () => {
  const p = perfil({
    patrimonio: {
      vehiculo: true,
      documentoPorCobrar: true,
      otros: true,
    },
  });

  assert.deepEqual(codigos(p, "PAT"), [
    "PAT-01", "PAT-02", "PAT-03",
  ]);

  assert.equal(categoria(perfil(), "PAT").length, 0);
});

// ==================================================
// GARANTE
// ==================================================

test("T14 - Menor a 25 anos requiere revision", () => {
  const resultado = evaluarGarante(
    perfil({ edad: 24 })
  );

  assert.equal(resultado.requiereRevision, true);
  assert.equal(resultado.confirmado, false);
  assert.ok(resultado.motivos.includes("EDAD"));
});

test("T15 - Limite exacto de 25 anos", () => {
  const resultado = evaluarGarante(
    perfil({ edad: 25 })
  );

  assert.ok(!resultado.motivos.includes("EDAD"));
});

test("T16 - Antiguedad de 12 meses requiere revision", () => {
  const resultado = evaluarGarante(
    perfil({ antiguedadLaboralMeses: 12 })
  );

  assert.ok(resultado.motivos.includes(
    "ANTIGUEDAD_LABORAL"
  ));
});

test("T17 - Antiguedad superior a 12 meses", () => {
  const resultado = evaluarGarante(
    perfil({ antiguedadLaboralMeses: 13 })
  );

  assert.ok(!resultado.motivos.includes(
    "ANTIGUEDAD_LABORAL"
  ));
});

test("T18 - Motivos manuales del asesor", () => {
  for (const motivo of [
    "SOLVENCIA",
    "HISTORIAL",
    "RESPALDO_PRESTAMO",
  ]) {
    const resultado = evaluarGarante(perfil({
      garante: {
        requerido: false,
        motivos: [motivo],
      },
    }));

    assert.equal(resultado.requiereRevision, true);
    assert.ok(resultado.motivos.includes(motivo));
  }
});

test("T19 - Multiples motivos sin duplicacion", () => {
  const resultado = evaluarGarante(perfil({
    edad: 23,
    vivienda: "ALQUILER",
    antiguedadLaboralMeses: 6,
    garante: {
      requerido: false,
      motivos: ["SOLVENCIA", "SOLVENCIA"],
    },
  }));

  assert.deepEqual(
    [...resultado.motivos].sort(),
    [
      "ANTIGUEDAD_LABORAL",
      "EDAD",
      "SOLVENCIA",
      "VIVIENDA",
    ]
  );
});

test("T20 - Revision no equivale a garante confirmado", () => {
  const p = perfil({ edad: 21 });

  assert.equal(
    evaluarGarante(p).requiereRevision,
    true
  );

  assert.equal(
    evaluarGarante(p).confirmado,
    false
  );

  assert.equal(categoria(p, "GAR").length, 0);
});

test("T21 - Garante confirmado con vivienda propia", () => {
  const p = perfil({
    garante: {
      requerido: true,
      motivos: ["SOLVENCIA"],
      vivienda: "PROPIA",
    },
  });

  assert.deepEqual(codigos(p, "GAR"), [
    "GAR-01", "GAR-02", "GAR-03",
    "GAR-04", "GAR-05",
  ]);

  assert.equal(
    evaluarGarante(p).confirmado,
    true
  );
});

test("T22 - Garante con excepcion de vivienda familiar", () => {
  const p = perfil({
    garante: {
      requerido: true,
      motivos: ["SOLVENCIA"],
      vivienda: "FAMILIAR",
      familiarPrimerGrado: true,
    },
  });

  assert.deepEqual(codigos(p, "GAR"), [
    "GAR-01", "GAR-02", "GAR-03",
    "GAR-04", "GAR-06",
  ]);
});

// ==================================================
// INTEGRIDAD DEL MOTOR
// ==================================================

test("T23 - Seleccion inicial obligatoria y condicional", () => {
  const p = perfil({
    segundaActividad: true,
  });

  for (const item of items(p)) {
    assert.equal(
      item.seleccionado,
      item.aplicabilidad === "OBLIGATORIO"
    );

    assert.equal(item.estado, "PENDIENTE");
    assert.deepEqual(item.archivos, []);
  }

  assert.deepEqual(
    items(p)
      .filter(i =>
        i.aplicabilidad === "SI_CORRESPONDE"
      )
      .map(i => i.codigo)
      .sort(),
    ["IND-04", "IND-06", "SEG-01", "SEG-02"]
  );
});

test("T24 - Identificadores unicos y separados por solicitud", () => {
  const p = perfil({
    segundaActividad: true,
    pasivos: [
      { id: "P1", entidad: "Banco A" },
      { id: "P2", entidad: "Banco A" },
    ],
    patrimonio: {
      vehiculo: true,
      documentoPorCobrar: true,
      otros: true,
    },
    garante: {
      requerido: true,
      motivos: ["SOLVENCIA"],
      vivienda: "PROPIA",
    },
  });

  const ids = items(p).map(item => item.id);

  assert.equal(new Set(ids).size, ids.length);

  const otros = items({
    ...p,
    solicitudId: "TEST-002",
  }).map(item => item.id);

  assert.ok(otros.every(id => !ids.includes(id)));
});

test("T25 - Generacion determinista", () => {
  const p = perfil({
    segundaActividad: true,
  });

  assert.deepEqual(
    generarRequisitos(p),
    generarRequisitos(structuredClone(p))
  );
});

test("T26 - El motor no modifica el perfil original", () => {
  const p = perfil({
    vivienda: "ALQUILER",
    edad: 22,
  });

  const anterior = structuredClone(p);

  generarRequisitos(p);
  evaluarGarante(p);

  assert.deepEqual(p, anterior);
});

test("T27 - Documentos y alternativas independientes", () => {
  const p = perfil();

  const a = items(p);
  const b = items(p);

  a[0].archivos.push("demo.pdf");

  assert.deepEqual(b[0].archivos, []);

  const viviendaA = a.find(
    item => item.codigo === "VIV-01"
  );

  const viviendaB = b.find(
    item => item.codigo === "VIV-01"
  );

  viviendaA.alternativas.push("Documento temporal");

  assert.equal(viviendaB.alternativas.length, 5);

  assert.equal(
    categoria(p, "VIV")[0].alternativas.length,
    5
  );
});

// ==================================================
// MODELO CENTRAL
// ==================================================

test("T28 - Doce expedientes QA y dashboard consistente", () => {
  assert.equal(EXPEDIENTES_DEMO.length, 12);
  assert.equal(solicitudesDemo.length, 12);

  assert.equal(
    new Set(EXPEDIENTES_DEMO.map(
      item => item.solicitudId
    )).size,
    12
  );

  for (const fila of solicitudesDemo) {
    const expediente = obtenerExpedienteDemo(fila[0]);

    assert.ok(expediente);
    assert.ok(expediente.solicitudId.startsWith("KIVO-QA-"));
    assert.equal(fila[1], expediente.nombre);
    assert.equal(
      fila[2],
      expediente.montoSolicitado.toLocaleString("en-US")
    );
    assert.equal(fila[3], formatoPlazo(expediente.plazoMeses));
    assert.equal(fila[4], expediente.etapa);
    assert.equal(fila[5], expediente.estadoDetalle);
    assert.equal(fila[6], expediente.horaActualizacion);
    assert.equal(fila[7], expediente.actualizado);
  }
});

test("T29 - Perfiles QA completos e independientes", () => {
  for (const item of EXPEDIENTES_DEMO) {
    const id = item.solicitudId;
    const expediente = obtenerExpedienteDemo(id);
    const perfil = obtenerPerfilDemo(id);

    assert.ok(expediente);
    assert.ok(perfil);
    assert.equal(perfil.solicitudId, id);
    assert.deepEqual(expediente.perfilInicial, perfil);
    assert.ok(expediente.ingresoMensual > 0);
    assert.ok(expediente.montoSolicitado > 0);

    const original = structuredClone(perfil);

    perfil.patrimonio.vehiculo =
      !perfil.patrimonio.vehiculo;

    assert.deepEqual(obtenerPerfilDemo(id), original);
  }
});

test("T30 - Datos desconocidos permanecen pendientes", () => {
  assert.equal(
    obtenerExpedienteDemo("INEXISTENTE"),
    null
  );

  assert.equal(
    obtenerPerfilDemo("INEXISTENTE"),
    null
  );

  assert.equal(formatoMonto(undefined), "Pendiente");
  assert.equal(formatoPlazo(undefined), "Pendiente");
  assert.equal(formatoMonto(0), "Bs 0.00");
  assert.equal(formatoMonto(54000), "Bs 54,000.00");
  assert.equal(formatoPlazo(24), "24 meses");
});


test("T31 - Busqueda por carnet de identidad", () => {
  const expediente = EXPEDIENTES_DEMO.find(
    item => item.carnet,
  );

  assert.ok(expediente);

  const resultado = buscarSolicitudesDemo(
    expediente.carnet,
  );

  assert.equal(resultado.length, 1);
  assert.equal(
    resultado[0][0],
    expediente.solicitudId,
  );
});

test("T32 - Busqueda sin distincion de acentos", () => {
  const resultado = buscarSolicitudesDemo("  aNdReS  ");

  assert.equal(resultado.length, 1);
  assert.equal(resultado[0][0], "KIVO-QA-11-2026-LP");
});

test("T33 - Busqueda por numero de solicitud", () => {
  for (const item of EXPEDIENTES_DEMO) {
    const resultado = buscarSolicitudesDemo(
      item.solicitudId,
    );

    assert.equal(resultado.length, 1);
    assert.equal(
      resultado[0][0],
      item.solicitudId,
    );
  }
});

test("T34 - Filtros y totales del dashboard QA", () => {
  assert.equal(buscarSolicitudesDemo().length, 12);
  assert.equal(buscarSolicitudesDemo("", "Asignada").length, 12);
  assert.equal(buscarSolicitudesDemo("", "Evaluación").length, 0);
  assert.equal(buscarSolicitudesDemo("", "Visita").length, 0);
  assert.equal(buscarSolicitudesDemo("", "Comité").length, 0);
  assert.equal(buscarSolicitudesDemo("", "Firma contrato").length, 0);
  assert.equal(buscarSolicitudesDemo("", "Desembolsada").length, 0);
  assert.equal(buscarSolicitudesDemo("INEXISTENTE").length, 0);
});

test("T35 - Contactos previos no inventados", () => {
  for (const item of EXPEDIENTES_DEMO) {
    assert.equal(
      obtenerExpedienteDemo(item.solicitudId).contactoPrevio,
      undefined
    );
  }
});


test("T36 - Seis asalariados y seis independientes", () => {
  const perfiles = EXPEDIENTES_DEMO.map(
    item => obtenerPerfilDemo(item.solicitudId)
  );

  assert.equal(
    perfiles.filter(p => p.actividad === "ASALARIADO").length,
    6
  );

  assert.equal(
    perfiles.filter(p => p.actividad === "INDEPENDIENTE").length,
    6
  );
});

test("T37 - Cobertura de los cuatro tipos de vivienda", () => {
  const viviendas = new Set(
    EXPEDIENTES_DEMO.map(
      item => item.perfilInicial.vivienda
    )
  );

  assert.deepEqual(
    viviendas,
    new Set(["PROPIA", "FAMILIAR", "ALQUILER", "ANTICRETICO"])
  );
});

test("T38 - Requisitos esperados por cada escenario QA", () => {
  const esperados = [
    10, 18, 9, 14, 16, 22,
    9, 17, 19, 11, 16, 14
  ];

  for (let i = 0; i < esperados.length; i++) {
    const id = `KIVO-QA-${String(i + 1).padStart(2, "0")}-2026-LP`;
    const perfil = obtenerPerfilDemo(id);

    assert.ok(perfil);
    assert.equal(items(perfil).length, esperados[i], id);
  }
});

test("T39 - Menor de 25 con vivienda propia", () => {
  const perfil = obtenerPerfilDemo("KIVO-QA-03-2026-LP");

  assert.equal(perfil.edad, 23);
  assert.equal(perfil.vivienda, "PROPIA");

  const revision = evaluarGarante(perfil);

  assert.equal(revision.requiereRevision, true);
  assert.equal(revision.confirmado, false);
  assert.ok(revision.motivos.includes("EDAD"));
  assert.ok(!revision.motivos.includes("VIVIENDA"));
});

test("T40 - Limites de edad y antiguedad laboral", () => {
  const perfil = obtenerPerfilDemo("KIVO-QA-07-2026-LP");
  const revision = evaluarGarante(perfil);

  assert.equal(perfil.edad, 25);
  assert.equal(perfil.antiguedadLaboralMeses, 12);
  assert.ok(!revision.motivos.includes("EDAD"));
  assert.ok(revision.motivos.includes("ANTIGUEDAD_LABORAL"));
});

test("T41 - Identificadores exclusivos de pruebas QA", () => {
  for (const item of EXPEDIENTES_DEMO) {
    assert.match(
      item.solicitudId,
      /^KIVO-QA-\d{2}-2026-LP$/
    );

    assert.match(item.carnet, /^\d{7}$/);
    assert.ok(item.nombre.trim().split(/\s+/).length >= 3);
    assert.ok(!item.nombre.includes("Demo"));
    assert.equal(item.etapa, "Asignada");
  }
});

test("T42 - Garante confirmado y documentacion", () => {
  const propia = obtenerPerfilDemo("KIVO-QA-05-2026-LP");
  const familiar = obtenerPerfilDemo("KIVO-QA-06-2026-LP");

  assert.equal(evaluarGarante(propia).confirmado, true);
  assert.equal(evaluarGarante(familiar).confirmado, true);

  assert.ok(items(propia).some(
    item => item.codigo === "GAR-05"
  ));

  assert.ok(items(familiar).some(
    item => item.codigo === "GAR-06"
  ));
});


test("T43 - Cliente sin motivos no requiere garante", () => {
  const p = obtenerPerfilDemo("KIVO-QA-01-2026-LP");

  assert.equal(obtenerDecisionGarante(p), "NO_REQUIERE");
  assert.equal(validarDecisionGarante(p), true);
});

test("T44 - Menor de 25 con vivienda propia requiere revision", () => {
  const p = obtenerPerfilDemo("KIVO-QA-03-2026-LP");

  assert.equal(obtenerDecisionGarante(p), "PENDIENTE");
  assert.equal(validarDecisionGarante(p), false);
});

test("T45 - Excepcion sin justificacion queda bloqueada", () => {
  const p = obtenerPerfilDemo("KIVO-QA-03-2026-LP");

  p.garante.decision = "NO_REQUIERE";

  assert.equal(validarDecisionGarante(p), false);

  p.garante.justificacion = "   ";

  assert.equal(validarDecisionGarante(p), false);
});

test("T46 - Excepcion justificada en modo demostracion", () => {
  const p = obtenerPerfilDemo("KIVO-QA-03-2026-LP");

  p.garante.decision = "NO_REQUIERE";
  p.garante.justificacion =
    "Escenario QA: excepcion sujeta a validacion de Kivo.";

  assert.equal(validarDecisionGarante(p), true);
  assert.equal(evaluarGarante(p).confirmado, false);
  assert.equal(categoria(p, "GAR").length, 0);
});

test("T47 - Garante confirmado con vivienda propia", () => {
  const p = obtenerPerfilDemo("KIVO-QA-05-2026-LP");

  assert.equal(obtenerDecisionGarante(p), "REQUIERE");
  assert.equal(validarDecisionGarante(p), true);
  assert.equal(categoria(p, "GAR").length, 5);
});

test("T48 - Garante sin vivienda seleccionada", () => {
  const p = obtenerPerfilDemo("KIVO-QA-05-2026-LP");

  p.garante.vivienda = undefined;

  assert.equal(validarDecisionGarante(p), false);
});

test("T49 - Excepcion familiar debe estar confirmada", () => {
  const p = obtenerPerfilDemo("KIVO-QA-06-2026-LP");

  p.garante.familiarPrimerGrado = false;

  assert.equal(validarDecisionGarante(p), false);

  p.garante.familiarPrimerGrado = true;

  assert.equal(validarDecisionGarante(p), true);
  assert.ok(codigos(p, "GAR").includes("GAR-06"));
});

test("T50 - Decision pendiente bloquea confirmacion", () => {
  const p = obtenerPerfilDemo("KIVO-QA-01-2026-LP");

  p.garante.decision = "PENDIENTE";

  assert.equal(validarDecisionGarante(p), false);
});

test("T51 - Decision contradictoria es invalida", () => {
  const p = obtenerPerfilDemo("KIVO-QA-05-2026-LP");

  p.garante.decision = "NO_REQUIERE";
  p.garante.justificacion = "Caso contradictorio";

  assert.equal(validarDecisionGarante(p), false);

  p.garante.decision = "REQUIERE";
  p.garante.requerido = false;

  assert.equal(validarDecisionGarante(p), false);
});

test("T52 - Decision y justificacion aisladas por expediente", () => {
  const id = "KIVO-QA-03-2026-LP";
  const p = obtenerPerfilDemo(id);

  p.garante.decision = "NO_REQUIERE";
  p.garante.justificacion = "Prueba temporal";

  const original = obtenerPerfilDemo(id);

  assert.equal(obtenerDecisionGarante(original), "PENDIENTE");
  assert.equal(original.garante.justificacion, undefined);
});

test("T53 - Estado inicial de los doce escenarios QA", () => {
  const pendientes = [3, 4, 7, 8, 11];
  const requieren = [5, 6];

  for (let i = 1; i <= 12; i++) {
    const id = `KIVO-QA-${String(i).padStart(2, "0")}-2026-LP`;
    const p = obtenerPerfilDemo(id);

    const esperado = pendientes.includes(i)
      ? "PENDIENTE"
      : requieren.includes(i)
        ? "REQUIERE"
        : "NO_REQUIERE";

    assert.equal(obtenerDecisionGarante(p), esperado, id);

    assert.equal(
      validarDecisionGarante(p),
      esperado !== "PENDIENTE",
      id
    );
  }
});
