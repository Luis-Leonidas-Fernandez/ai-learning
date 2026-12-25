import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';
import {
  areaUrl,
  getAgrupadorById,
  getAgrupadores,
  getAreas,
  getCobertura,
  getCoberturaBadgeClass,
  getCoberturaLabel,
  getCoberturaShortLabel,
  getDesbloqueos,
  getDisponibilidadContenido,
  getEtapas,
  getLibros,
  getMaterias,
  getMateriasByArea,
  getMateriasDivididas,
  getModuloById,
  getModulos,
  getModulosByEtapa,
  getModulosByMateria,
  getPrerrequisitos,
  getProgresoAprendizaje,
  getReferencias,
  getRegistroById,
  getRelacionados,
  getTemaById,
  getTemas,
  getTemasByModulo,
  isCoberturaCompleta,
  loadCurriculum,
  materiaUrl,
  scanContenidoDisponible,
  temaUrl,
  validateCurriculumIntegrity,
} from '../src/lib/curriculum.ts';

const curriculum = loadCurriculum();

describe('Curriculum Engine — Integrity & Official Metrics', () => {
  it('passes full integrity validation with zero errors', () => {
    const result = validateCurriculumIntegrity(curriculum);
    assert.deepEqual(result.errors, []);
    assert.equal(result.ok, true);

    assert.equal(result.metrics.areas, 8);
    assert.equal(result.metrics.materias, 60);
    assert.equal(result.metrics.materiasDivididas, 5);
    assert.equal(result.metrics.modulos, 65);
    assert.equal(result.metrics.temasEvaluables, 577);
    assert.equal(result.metrics.agrupadores, 31);
    assert.equal(result.metrics.registrosTotales, 608);
    assert.equal(result.metrics.relacionesPadreHijo, 105);
    assert.equal(result.metrics.temasRutaPrincipal, 434);
    assert.equal(result.metrics.temasBajoDemanda, 72);
    assert.equal(result.metrics.temasDiferidos, 71);
    assert.equal(result.metrics.prerrequisitosObligatorios, 700);
    assert.equal(result.metrics.prerrequisitosRecomendados, 372);
    assert.equal(result.metrics.correspondenciasBibliograficas, 1766);
    assert.equal(result.metrics.correspondenciasConLibro, 1671);
    assert.equal(result.metrics.correspondenciasSinCobertura, 95);
    assert.equal(result.metrics.correspondenciasVerificacionLectura, 531);
    assert.equal(result.metrics.correspondenciasVerificacionEstructura, 1235);
    assert.equal(result.metrics.librosReferenciados, 40);
    assert.equal(result.metrics.temasCoberturaCompleta, 374);
    assert.equal(result.metrics.temasCoberturaCompletaCombinada, 6);
    assert.equal(result.metrics.temasCoberturaCompletaTotal, 380);
    assert.equal(result.metrics.temasCoberturaParcial, 102);
    assert.equal(result.metrics.temasSinCobertura, 95);
    assert.equal(result.metrics.temasConCobertura, 482);
    assert.equal(result.metrics.temasVerificacionLectura, 206);
    assert.equal(result.metrics.temasVerificacionEstructura, 371);
    assert.equal(
      result.metrics.temasCoberturaCompleta +
        result.metrics.temasCoberturaCompletaCombinada +
        result.metrics.temasCoberturaParcial,
      482
    );
    assert.equal(result.metrics.relacionesTematicasValidadas, 22);
  });

  it('maintains unique canonical URLs and excludes agrupadores from topic pages', () => {
    const temas = getTemas(curriculum);
    const agrupadores = getAgrupadores(curriculum);
    assert.equal(temas.length, 577);
    assert.equal(agrupadores.length, 31);

    const urls = new Set(temas.map((t) => t.url));
    assert.equal(urls.size, 577);

    for (const agr of agrupadores) {
      assert.equal(getTemaById(agr.id, curriculum), undefined);
      assert.equal(getAgrupadorById(agr.id, curriculum)?.id, agr.id);
      assert.equal(getRegistroById(agr.id, curriculum)?.tipo, 'agrupador');
      assert.equal(urls.has(temaUrl(agr.id)), false);
    }
  });

  it('verifies all 5 split materias have ordered -A/-B modules without losing topics', () => {
    const split = getMateriasDivididas(curriculum);
    assert.deepEqual(
      split.map((m) => m.id),
      ['A01-M08', 'A03-M25', 'A04-M29', 'A07-M53', 'A08-M60']
    );

    for (const mat of split) {
      const mods = getModulosByMateria(mat.id, curriculum);
      assert.equal(mods.length, 2, `${mat.id} should have 2 modules`);
      assert.ok(mods[0].id.endsWith('-A'));
      assert.ok(mods[1].id.endsWith('-B'));
      assert.ok(mods[0].ordenModulo < mods[1].ordenModulo);

      const modTemas = mods.flatMap((m) => m.temasIds);
      assert.equal(modTemas.length, mat.temasIds.length);
      assert.deepEqual(new Set(modTemas), new Set(mat.temasIds));
    }
  });
});

describe('Curriculum Engine — Queries & Relationships', () => {
  it('queries areas, materias, modules, and stages accurately', () => {
    const areas = getAreas(curriculum);
    assert.equal(areas.length, 8);
    assert.equal(areas[0].url, areaUrl('A01'));
    assert.equal(
      areas.reduce((s, a) => s + a.materiasIds.length, 0),
      getMaterias(curriculum).length
    );
    assert.ok(getMateriasByArea('A01', curriculum).every((m) => m.areaId === 'A01'));
    assert.equal(getMateriasByArea('A02', curriculum).find((m) => m.id === 'A02-M09')?.url, materiaUrl('A02-M09'));

    const etapas = getEtapas(curriculum);
    assert.equal(etapas.length, 12);
    assert.equal(
      etapas.reduce((s, e) => s + e.modulosIds.length, 0),
      getModulos(curriculum).length
    );
    assert.ok(getModulosByEtapa('E0', curriculum).length === 4);
    assert.equal(getModuloById('M-A02-M09', curriculum)?.ordenModulo, 1);
    assert.equal(getTemasByModulo('M-A02-M09', curriculum).length, 10);
  });

  it('resolves prerequisites, unlocks, references, coverage, and books for sample topics', () => {
    const vec = getTemaById('A02-M09-T05', curriculum);
    assert.ok(vec);
    assert.equal(vec.etapaId, 'E0');
    assert.equal(vec.moduloId, 'M-A02-M09');
    assert.equal(vec.ordenGlobal, 4);
    assert.equal(vec.referencias.length, 3);
    assert.ok(vec.referencias.every((r) => r.libroId === 'B016'));
    assert.equal(getCobertura('A02-M09-T05', curriculum)?.estadoConsolidado, 'completa');

    const gpt = getTemaById('A05-M34-T02', curriculum);
    assert.ok(gpt);
    const prereqs = getPrerrequisitos('A05-M34-T02', curriculum);
    assert.deepEqual(
      prereqs.obligatorios.map((t) => t.id).sort(),
      ['A04-M29-T07.02', 'A05-M34-T03']
    );

    const unlocks = getDesbloqueos('A05-M34-T03', curriculum);
    assert.ok(unlocks.obligatorios.some((t) => t.id === 'A05-M34-T02'));

    assert.equal(getReferencias('A01-M03-T03', curriculum).length, 0);
    assert.equal(getCobertura('A01-M03-T03', curriculum)?.estadoConsolidado, 'sin_cobertura');
    assert.equal(getReferencias('A01-M01-T02', curriculum).length, 1);
    assert.equal(getCobertura('A01-M01-T02', curriculum)?.estadoConsolidado, 'completa');
    assert.equal(getLibros(curriculum).length, 40);
  });

  it('loads T6.4 bibliographic expansion (B021–B029) and metadata catalog accurately', () => {
    const libros = getLibros(curriculum);
    assert.equal(libros.length, 40);
    assert.equal(
      libros.reduce((sum, l) => sum + l.correspondenciasCount, 0),
      1671
    );

    const expectedT64Books: Record<string, number> = {
      B021: 17,
      B022: 33,
      B023: 58,
      B024: 20,
      B025: 61,
      B026: 13,
      B027: 11,
      B028: 27,
      B029: 31,
    };

    for (const [id, expectedCount] of Object.entries(expectedT64Books)) {
      const book = libros.find((l) => l.id === id);
      assert.ok(book, `Missing book ${id}`);
      assert.equal(book.correspondenciasCount, expectedCount, `Mismatch count for ${id}`);
      assert.ok(book.tituloCompleto && book.tituloCompleto.length > 0, `Missing tituloCompleto for ${id}`);
      assert.ok(book.autores && book.autores.length > 0, `Missing autores for ${id}`);
      assert.ok(book.paginasFisicas && book.paginasFisicas > 0, `Missing paginasFisicas for ${id}`);
      assert.ok(book.anio && book.anio >= 2020, `Missing anio for ${id}`);
    }

    // Spot-check T6.4 transitions preserved in B001–B040
    assert.equal(getCobertura('A05-M35-T04', curriculum)?.estadoConsolidado, 'completa'); // RLVR (B022)
    assert.equal(getCobertura('A06-M45-T05', curriculum)?.estadoConsolidado, 'completa'); // CUDA (B023)
    assert.equal(getCobertura('A06-M48-T02', curriculum)?.estadoConsolidado, 'completa'); // Federated learning (B026/B027/B029)
    assert.equal(getCobertura('A02-M19-X05', curriculum)?.estadoConsolidado, 'completa'); // System security (B028/B029)
    assert.equal(getCobertura('A05-M35-T06', curriculum)?.estadoConsolidado, 'parcial'); // KTO (B025)
  });

  it('loads B030–B040 expansion, completa_combinada category, depth notes, and policy #6067 invariants', () => {
    const libros = getLibros(curriculum);
    const expectedNewBooks: Record<string, number> = {
      B030: 32,
      B031: 20,
      B032: 14,
      B033: 26,
      B034: 60,
      B035: 25,
      B036: 30,
      B037: 41,
      B038: 141,
      B039: 42,
      B040: 137,
    };

    let newCorrSum = 0;
    for (const [id, expectedCount] of Object.entries(expectedNewBooks)) {
      const book = libros.find((l) => l.id === id);
      assert.ok(book, `Missing book ${id}`);
      assert.equal(book.correspondenciasCount, expectedCount, `Mismatch count for ${id}`);
      assert.ok(book.tituloCompleto && book.tituloCompleto.length > 0, `Missing tituloCompleto for ${id}`);
      assert.ok(book.autores && book.autores.length > 0, `Missing autores for ${id}`);
      assert.ok(book.paginasFisicas && book.paginasFisicas > 0, `Missing paginasFisicas for ${id}`);
      assert.ok(book.anio && book.anio >= 2015, `Missing anio for ${id}`);
      newCorrSum += book.correspondenciasCount;
    }
    assert.equal(newCorrSum, 568);

    // Exact 6 completa_combinada topics (same-book & multi-book)
    const combinedTopics = getTemas(curriculum)
      .filter((t) => t.cobertura.estadoConsolidado === 'completa_combinada')
      .map((t) => t.id)
      .sort();
    assert.deepEqual(combinedTopics, [
      'A01-M01-T03',
      'A01-M01-T04',
      'A04-M29-T13',
      'A06-M44-T05',
      'A06-M49-T06',
      'A06-M49-T13',
    ]);
    assert.equal(isCoberturaCompleta('completa'), true);
    assert.equal(isCoberturaCompleta('completa_combinada'), true);
    assert.equal(isCoberturaCompleta('parcial'), false);
    assert.equal(isCoberturaCompleta('sin_cobertura'), false);
    assert.equal(getCoberturaLabel('completa_combinada'), 'Completa combinada');
    assert.equal(getCoberturaShortLabel('completa_combinada'), 'comp. comb.');
    assert.equal(getCoberturaBadgeClass('completa_combinada'), 'b-info');

    // Spot-check key B030–B040 transitions & preserved real gaps
    assert.equal(getCobertura('A07-M53-T04', curriculum)?.estadoConsolidado, 'completa'); // Calibration (B038/B040)
    assert.equal(getCobertura('A07-M52-T13.02', curriculum)?.estadoConsolidado, 'completa'); // Causal inference (B040)
    assert.equal(getCobertura('A07-M53-T10', curriculum)?.estadoConsolidado, 'parcial'); // Machine unlearning (B034)
    assert.equal(getCobertura('A02-M19-X01', curriculum)?.estadoConsolidado, 'sin_cobertura'); // CIA triad stays uncovered

    // Exact principal uniqueness & policy #6067 4D persisted exact-section count
    let depthBoundRefs = 0;
    let exact4DTopics = 0;
    for (const t of getTemas(curriculum)) {
      const principals = t.referencias.filter((r) => r.tipoLectura === 'principal');
      if (t.cobertura.estadoConsolidado === 'sin_cobertura') {
        assert.equal(principals.length, 0, `${t.id} sin_cobertura must have 0 principal refs`);
      } else {
        assert.equal(principals.length, 1, `${t.id} must have exactly 1 principal ref`);
      }
      if (t.cobertura.detalleProfundidad.includes('4D persistida')) {
        exact4DTopics += 1;
      }
      for (const r of t.referencias) {
        const bookNum = Number.parseInt(r.libroId.slice(1), 10);
        if (bookNum >= 30 && bookNum <= 40) {
          assert.ok(r.profundidadCategoria, `Missing depth category for ${t.id} -> ${r.libroId}`);
          depthBoundRefs += 1;
        } else {
          assert.equal(r.profundidadCategoria, undefined, `Unexpected depth on ${t.id} -> ${r.libroId}`);
        }
      }
    }
    assert.equal(depthBoundRefs, 568);
    assert.equal(exact4DTopics, 51);
  });

  it('uses curated validated relations and excludes S6 removed homonym pair', () => {
    assert.deepEqual(getRelacionados('A02-M17-X06', curriculum), []);
    assert.deepEqual(getRelacionados('A05-M33-T10.02', curriculum), []);
  });
});

describe('Curriculum Engine — Content Availability vs Progress Separation', () => {
  it('never infers completed progress from educational content files and ignores underscore dirs', () => {
    const tmp = mkdtempSync(join(tmpdir(), 'ai-learning-content-test-'));
    try {
      mkdirSync(join(tmp, '_poc-ignored'), { recursive: true });
      mkdirSync(join(tmp, 'A02-ciencias-computacion'), { recursive: true });
      writeFileSync(
        join(tmp, '_poc-ignored', 'fake.md'),
        '---\ntema_id: "A02-M09-T01"\n---\nignored\n'
      );
      writeFileSync(
        join(tmp, 'A02-ciencias-computacion', 'sample.md'),
        '---\ntema_id: "A02-M09-T04"\n---\nhello\n'
      );

      const index = scanContenidoDisponible(tmp);
      assert.equal(index.has('A02-M09-T01'), false);
      assert.equal(index.has('A02-M09-T04'), true);

      const customData = { ...curriculum, contenidoIndex: index };
      assert.equal(getDisponibilidadContenido('A02-M09-T04', customData).estado, 'disponible');
      assert.equal(getDisponibilidadContenido('A02-M09-T05', customData).estado, 'pendiente');

      // Progress must remain decoupled even when content file exists
      assert.equal(getProgresoAprendizaje('A02-M09-T04').estado, 'no_registrado');
      assert.equal(getProgresoAprendizaje('A02-M09-T05').estado, 'no_registrado');
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  });

  it('validates every detected available topic against the curriculum and real files without coupling progress', () => {
    const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
    const temasRoot = join(repoRoot, 'temas');
    const available = getTemas(curriculum).filter(
      (t) => getDisponibilidadContenido(t.id, curriculum).estado === 'disponible'
    );

    assert.ok(available.length > 0, 'Expected at least one published educational topic');
    assert.equal(available.length, curriculum.contenidoIndex.size);

    for (const [temaId, relPath] of curriculum.contenidoIndex.entries()) {
      const tema = getTemaById(temaId, curriculum);
      assert.ok(tema, `Detected tema_id "${temaId}" must be a valid evaluable topic`);
      assert.equal(getAgrupadorById(temaId, curriculum), undefined, `Agrupador "${temaId}" must not be published as a topic`);

      const disp = getDisponibilidadContenido(temaId, curriculum);
      assert.equal(disp.estado, 'disponible');
      assert.equal(disp.rutaArchivo, relPath);

      const fullPath = join(temasRoot, relPath);
      assert.equal(existsSync(fullPath), true, `Missing content file: ${relPath}`);
      const content = readFileSync(fullPath, 'utf-8');
      assert.match(content, new RegExp(`^tema_id:\\s*["']?${temaId.replace(/\./g, '\\.')}["']?\\s*$`, 'm'));

      // Progress API remains independent from content availability (may evolve in W5)
      const progress = getProgresoAprendizaje(temaId);
      assert.equal(progress.temaId, temaId);
      assert.equal(typeof progress.estado, 'string');
    }
  });
});
