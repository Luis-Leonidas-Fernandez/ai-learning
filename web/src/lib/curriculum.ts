import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'csv-parse/sync';

export type EtapaId =
  | 'E0'
  | 'E1'
  | 'E2'
  | 'E3'
  | 'E4-RLB'
  | 'E4-CVM'
  | 'E4-GEN'
  | 'E4-LLM'
  | 'E4-SYS'
  | 'E5'
  | 'ON_DEMAND'
  | 'DEFERRED';

export type TrackTipo = 'nucleo' | 'especializacion' | 'bajo_demanda' | 'diferido';
export type TipoCobertura =
  | 'completa'
  | 'completa_combinada'
  | 'parcial'
  | 'sin_cobertura';
export type DisponibilidadEstado = 'disponible' | 'pendiente';
export type ProgresoEstado = 'no_registrado';
export type DificultadNivel =
  | 'fundamental'
  | 'basico'
  | 'intermedio'
  | 'avanzado'
  | 'especializado';
export type LibroAnclaEstado =
  | 'sin_ancla'
  | 'vigente'
  | 'actualizado_b040'
  | 'nuevo_b040'
  | 'empate_preservado';

export interface DificultadTema {
  temaId: string;
  nivel: DificultadNivel;
  orden: number;
  cConceptual: number;
  cMatematica: number;
  cTecnica: number;
  cPrerrequisitos: number;
  estadoClasificacion: string;
  justificacionBreve: string;
}

export interface Area {
  id: string;
  nombre: string;
  url: string;
  materiasIds: string[];
  temasCount: number;
  agrupadoresCount: number;
}

export interface Materia {
  id: string;
  nombre: string;
  areaId: string;
  url: string;
  modulosIds: string[];
  esDividida: boolean;
  temasIds: string[];
  agrupadoresIds: string[];
  recursosMateriaIds: string[];
  proyectosMateriaIds: string[];
}

export interface Modulo {
  id: string;
  ordenModulo: number;
  etapaId: EtapaId;
  track: string;
  prioridadPedagogica: string;
  materiaId: string;
  alcanceResumen: string;
  libroAnclaId: string | null;
  libroAnclaHistoricoId: string | null;
  libroAnclaEstado: LibroAnclaEstado;
  libroAnclaNota: string;
  prerreqModulosObligatoriosIds: string[];
  prerreqModulosRecomendadosIds: string[];
  proyectoHitoId: string | null;
  criterioEntrada: string;
  criterioSalida: string;
  temasIds: string[];
}

export interface Etapa {
  id: EtapaId;
  nombre: string;
  grupo: 'principal' | 'especializacion' | 'bajo_demanda' | 'diferido';
  orden: number;
  modulosIds: string[];
  temasCount: number;
}

export interface ReferenciaBibliografica {
  temaId: string;
  libroId: string;
  libroTitulo: string;
  capituloId: string;
  capituloNumero: string;
  capituloTitulo: string;
  seccionId: string;
  seccionNumero: string;
  seccionTitulo: string;
  seccionNivel: string;
  paginaFisicaInicio: number | null;
  paginaFisicaFin: number | null;
  paginaImpresaInicio: number | null;
  paginaImpresaFin: number | null;
  tipoCobertura: Exclude<TipoCobertura, 'sin_cobertura'>;
  tipoLectura: string;
  estadoVerificacion: string;
  fuenteEvidencia: string;
  justificacion: string;
  profundidadCategoria?: string | null;
  profundidadNota?: string | null;
}

export interface CoberturaTema {
  temaId: string;
  estadoConsolidado: TipoCobertura;
  librosIds: string[];
  cantidadCorrespondencias: number;
  lecturaPrincipal: string;
  estadoVerificacionConsolidado: string;
  profundidadBibliografica: string;
  detalleProfundidad: string;
  deltaVsT64: string;
  estadoRecurso: string;
}

export interface LibroReferenciado {
  id: string;
  titulo: string;
  correspondenciasCount: number;
  temasIds: string[];
  tituloCompleto?: string;
  autores?: string[];
  anio?: number | null;
  edicion?: string | null;
  editorial?: string | null;
  isbn?: string | null;
  idioma?: string | null;
  paginasFisicas?: number | null;
  areaPrincipal?: string | null;
  areasSecundarias?: string[];
}

export interface RegistroBase {
  id: string;
  areaId: string;
  materiaId: string;
  materiaNombre: string;
  tituloOriginal: string;
  tituloNormalizado: string;
  tipo: 'tema' | 'agrupador';
  padreId: string | null;
  hijosIds: string[];
  procedencia: string;
  universidades: string[];
  recursosTemaIds: string[];
}

export interface Tema extends RegistroBase {
  tipo: 'tema';
  url: string;
  etapaId: EtapaId;
  moduloId: string;
  ordenModulo: number;
  ordenTema: number;
  ordenGlobal: number | null;
  enRutaPrincipal: boolean;
  prioridadPedagogica: string;
  rolTema: string;
  prerreqObligatoriosIds: string[];
  prerreqRecomendadosIds: string[];
  desbloqueaObligatoriosIds: string[];
  desbloqueaRecomendadosIds: string[];
  relacionadosIds: string[];
  evidenciaOrden: string;
  justificacionOrden: string;
  dificultad: DificultadTema | null;
  cobertura: CoberturaTema;
  referencias: ReferenciaBibliografica[];
}

export interface Agrupador extends RegistroBase {
  tipo: 'agrupador';
}

export type RegistroCurricular = Tema | Agrupador;

export interface DisponibilidadContenido {
  temaId: string;
  estado: DisponibilidadEstado;
  rutaArchivo: string | null;
}

export interface ProgresoAprendizaje {
  temaId: string;
  estado: ProgresoEstado;
}

export interface CurriculumMetrics {
  areas: number;
  materias: number;
  materiasDivididas: number;
  modulos: number;
  etapas: number;
  temasEvaluables: number;
  agrupadores: number;
  registrosTotales: number;
  relacionesPadreHijo: number;
  temasRutaPrincipal: number;
  temasBajoDemanda: number;
  temasDiferidos: number;
  prerrequisitosObligatorios: number;
  prerrequisitosRecomendados: number;
  correspondenciasBibliograficas: number;
  correspondenciasConLibro: number;
  correspondenciasSinCobertura: number;
  correspondenciasVerificacionLectura: number;
  correspondenciasVerificacionEstructura: number;
  librosReferenciados: number;
  temasCoberturaCompleta: number;
  temasCoberturaCompletaCombinada: number;
  temasCoberturaCompletaTotal: number;
  temasCoberturaParcial: number;
  temasSinCobertura: number;
  temasConCobertura: number;
  temasVerificacionLectura: number;
  temasVerificacionEstructura: number;
  relacionesTematicasValidadas: number;
  temasConContenidoDisponible: number;
  temasConDificultad: number;
}

export interface CurriculumValidationResult {
  ok: boolean;
  errors: string[];
  metrics: CurriculumMetrics;
}

export interface CurriculumData {
  areas: Area[];
  areasById: Map<string, Area>;
  materias: Materia[];
  materiasById: Map<string, Materia>;
  modulos: Modulo[];
  modulosById: Map<string, Modulo>;
  etapas: Etapa[];
  etapasById: Map<EtapaId, Etapa>;
  temas: Tema[];
  temasById: Map<string, Tema>;
  agrupadores: Agrupador[];
  agrupadoresById: Map<string, Agrupador>;
  registros: RegistroCurricular[];
  registrosById: Map<string, RegistroCurricular>;
  libros: LibroReferenciado[];
  librosById: Map<string, LibroReferenciado>;
  correspondenciasTotales: number;
  correspondenciasSinCobertura: number;
  correspondenciasVerificacionLectura: number;
  correspondenciasVerificacionEstructura: number;
  contenidoIndex: Map<string, string>;
}

const AREA_NAMES: Record<string, string> = {
  A01: 'Matemáticas',
  A02: 'Ciencias de la Computación',
  A03: 'Machine Learning',
  A04: 'Deep Learning',
  A05: 'Modelos Avanzados',
  A06: 'Sistemas de IA',
  A07: 'Evaluación y Seguridad',
  A08: 'IA Aplicada',
};

const STAGE_META: Record<
  EtapaId,
  { nombre: string; grupo: Etapa['grupo']; orden: number }
> = {
  E0: { nombre: 'E0 — Fundamentos', grupo: 'principal', orden: 1 },
  E1: { nombre: 'E1 — Machine Learning clásico y método', grupo: 'principal', orden: 2 },
  E2: { nombre: 'E2 — Fundamentos de Deep Learning', grupo: 'principal', orden: 3 },
  E3: { nombre: 'E3 — Arquitecturas modernas', grupo: 'principal', orden: 4 },
  'E4-RLB': { nombre: 'E4-RLB — Bayesiano y aprendizaje por refuerzo', grupo: 'especializacion', orden: 5 },
  'E4-CVM': { nombre: 'E4-CVM — Visión por computadora y multimodal', grupo: 'especializacion', orden: 6 },
  'E4-GEN': { nombre: 'E4-GEN — Modelos generativos', grupo: 'especializacion', orden: 7 },
  'E4-LLM': { nombre: 'E4-LLM — Lenguaje y LLM', grupo: 'especializacion', orden: 8 },
  'E4-SYS': { nombre: 'E4-SYS — Sistemas de IA y MLOps', grupo: 'especializacion', orden: 9 },
  E5: { nombre: 'E5 — Evaluación, seguridad e investigación', grupo: 'principal', orden: 10 },
  ON_DEMAND: { nombre: 'Bajo demanda', grupo: 'bajo_demanda', orden: 11 },
  DEFERRED: { nombre: 'Diferidos', grupo: 'diferido', orden: 12 },
};

const STAGE_ORDER: EtapaId[] = [
  'E0',
  'E1',
  'E2',
  'E3',
  'E4-RLB',
  'E4-CVM',
  'E4-GEN',
  'E4-LLM',
  'E4-SYS',
  'E5',
  'ON_DEMAND',
  'DEFERRED',
];

function resolveDefaultRepoRoot(): string {
  const candidates = [
    fileURLToPath(new URL('../../..', import.meta.url)),
    fileURLToPath(new URL('../../../..', import.meta.url)),
    process.cwd(),
    join(process.cwd(), '..'),
  ];
  for (const dir of candidates) {
    if (existsSync(join(dir, 'programa', 'Programa_IA_temas_v1.4.csv'))) {
      return dir;
    }
  }
  throw new Error('Could not locate repo root containing programa/Programa_IA_temas_v1.4.csv.');
}

const DEFAULT_REPO_ROOT = resolveDefaultRepoRoot();

export const areaUrl = (areaId: string): string => `/areas/${areaId}/`;
export const materiaUrl = (materiaId: string): string => `/materias/${materiaId}/`;
export const temaUrl = (temaId: string): string => `/temas/${temaId}/`;
export const itinerarioUrl = (): string => '/itinerario/';

function splitPipeList(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split('|')
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseOptionalInt(raw: string | undefined): number | null {
  if (!raw || raw.trim() === '') return null;
  const num = Number.parseInt(raw.trim(), 10);
  return Number.isNaN(num) ? null : num;
}

function readCsv(filePath: string): Array<Record<string, string>> {
  const raw = readFileSync(filePath, 'utf-8');
  return parse(raw, {
    bom: true,
    columns: true,
    skip_empty_lines: true,
  }) as Array<Record<string, string>>;
}

/**
 * Scans `temas/` for educational Markdown/MDX files that explicitly declare a
 * `tema_id` in YAML frontmatter. Underscore- and dot-prefixed entries are ignored.
 * File existence only indicates content availability — NEVER learning progress.
 */
export function scanContenidoDisponible(temasRoot: string): Map<string, string> {
  const index = new Map<string, string>();
  if (!existsSync(temasRoot)) return index;

  const walk = (dir: string): void => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.') || entry.name.startsWith('_')) continue;
      const fullPath = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
        continue;
      }
      if (!/\.(md|mdx)$/i.test(entry.name)) continue;
      const text = readFileSync(fullPath, 'utf-8');
      const fmMatch = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
      if (!fmMatch) continue;
      const idMatch = /^tema_id:\s*["']?([A-Za-z0-9.-]+)["']?\s*$/m.exec(fmMatch[1]);
      if (!idMatch) continue;
      const temaId = idMatch[1];
      if (index.has(temaId)) {
        throw new Error(`Duplicate content entry for tema_id "${temaId}": ${relative(temasRoot, fullPath)}`);
      }
      index.set(temaId, relative(temasRoot, fullPath));
    }
  };

  walk(temasRoot);
  return index;
}

function parseEtapaId(raw: string): EtapaId {
  if (raw in STAGE_META) return raw as EtapaId;
  throw new Error(`Unknown etapa_id: "${raw}"`);
}

function assertUniqueKey(seen: Set<string>, id: string, label: string): void {
  if (!id) throw new Error(`Empty ${label} identifier found.`);
  if (seen.has(id)) throw new Error(`Duplicate ${label} identifier: "${id}".`);
  seen.add(id);
}

export const isCoberturaCompleta = (estado: TipoCobertura): boolean =>
  estado === 'completa' || estado === 'completa_combinada';

export const getCoberturaLabel = (estado: TipoCobertura): string => {
  switch (estado) {
    case 'completa':
      return 'Completa';
    case 'completa_combinada':
      return 'Completa combinada';
    case 'parcial':
      return 'Parcial';
    case 'sin_cobertura':
      return 'Sin cobertura';
  }
};

export const getCoberturaShortLabel = (estado: TipoCobertura): string => {
  switch (estado) {
    case 'completa':
      return 'completa';
    case 'completa_combinada':
      return 'comp. comb.';
    case 'parcial':
      return 'parcial';
    case 'sin_cobertura':
      return 'sin cob.';
  }
};

export const getCoberturaBadgeClass = (estado: TipoCobertura): string => {
  switch (estado) {
    case 'completa':
      return 'b-accent';
    case 'completa_combinada':
      return 'b-info';
    case 'parcial':
      return 'b-rec';
    case 'sin_cobertura':
      return '';
  }
};

function parseTipoCobertura(raw: string): TipoCobertura {
  if (
    raw === 'completa' ||
    raw === 'completa_combinada' ||
    raw === 'parcial' ||
    raw === 'sin_cobertura'
  ) {
    return raw;
  }
  throw new Error(`Unknown tipo_cobertura / estado_cobertura_consolidado: "${raw}"`);
}

function refKey(temaId: string, libroId: string, capituloId: string, seccionId: string): string {
  return `${temaId}||${libroId}||${capituloId}||${seccionId}`;
}

export const formatOrdenGlobal = (orden: number | null): string =>
  orden === null ? '—' : String(orden).padStart(3, '0');

export const getDificultadLabel = (nivel: DificultadNivel): string => {
  switch (nivel) {
    case 'fundamental':
      return 'Fundamental';
    case 'basico':
      return 'Básico';
    case 'intermedio':
      return 'Intermedio';
    case 'avanzado':
      return 'Avanzado';
    case 'especializado':
      return 'Especializado';
  }
};

export const getDificultadShortLabel = (nivel: DificultadNivel): string => {
  switch (nivel) {
    case 'fundamental':
      return 'fund.';
    case 'basico':
      return 'bás.';
    case 'intermedio':
      return 'inter.';
    case 'avanzado':
      return 'avanz.';
    case 'especializado':
      return 'espec.';
  }
};

function parseDificultadNivel(raw: string): DificultadNivel {
  if (
    raw === 'fundamental' ||
    raw === 'basico' ||
    raw === 'intermedio' ||
    raw === 'avanzado' ||
    raw === 'especializado'
  ) {
    return raw;
  }
  throw new Error(`Unknown dificultad level: "${raw}"`);
}

function deriveEstadoRecurso(
  estadoConsolidado: TipoCobertura,
  estadoHistorico: string,
  etapaId: EtapaId
): string {
  if (estadoConsolidado === 'completa' || estadoConsolidado === 'completa_combinada') {
    return 'cubierto';
  }
  if (estadoConsolidado === 'parcial') {
    return 'parcial';
  }
  if (
    estadoHistorico === 'hueco_nucleo_por_cubrir' ||
    estadoHistorico === 'externo_registrado' ||
    estadoHistorico === 'actividad_investigacion_sin_libro' ||
    estadoHistorico === 'hueco_bajo_demanda' ||
    estadoHistorico === 'diferido_ampliacion'
  ) {
    return estadoHistorico;
  }
  if (etapaId === 'ON_DEMAND') return 'hueco_bajo_demanda';
  if (etapaId === 'DEFERRED') return 'diferido_ampliacion';
  return 'hueco_nucleo_por_cubrir';
}

function resolveAnchorBookS2(
  moduleTopicCount: number,
  oldAnchor: string | null,
  principalCounts: Map<string, number>,
  completeCounts: Map<string, number>
): { id: string | null; estado: LibroAnclaEstado; nota: string } {
  const entries = [...principalCounts.entries()];
  let eligible: Array<[string, number]> = [];
  if (moduleTopicCount <= 2) {
    eligible = entries.filter(([lid]) => (completeCounts.get(lid) ?? 0) >= 1);
  }
  if (eligible.length === 0) {
    eligible = entries.filter(([, count]) => count >= 2);
  }
  if (eligible.length === 0) {
    return {
      id: null,
      estado: 'sin_ancla',
      nota: 'Sin libro con ≥2 lecturas principales bajo regla S2 (B001–B040).',
    };
  }
  const maxPrin = Math.max(...eligible.map(([, count]) => count));
  const leaders = eligible
    .filter(([, count]) => count === maxPrin)
    .map(([lid]) => lid)
    .sort((a, b) => a.localeCompare(b));

  if (leaders.length === 1) {
    const winner = leaders[0];
    if (!oldAnchor) {
      return {
        id: winner,
        estado: 'nuevo_b040',
        nota: `Asignado desde B001–B040 bajo regla S2 (${maxPrin} lecturas principales).`,
      };
    }
    if (oldAnchor === winner) {
      return {
        id: winner,
        estado: 'vigente',
        nota: `Confirmado en B001–B040 (${maxPrin} lecturas principales).`,
      };
    }
    return {
      id: winner,
      estado: 'actualizado_b040',
      nota: `Actualizado desde ${oldAnchor} a ${winner} en B001–B040 (${maxPrin} lecturas principales vs. ${principalCounts.get(oldAnchor) ?? 0}).`,
    };
  }

  // Valid tie: preserve previous anchor when present among leaders
  if (oldAnchor && leaders.includes(oldAnchor)) {
    return {
      id: oldAnchor,
      estado: 'empate_preservado',
      nota: `Empate S2 en ${maxPrin} lecturas principales (${leaders.join(', ')}); se preserva ancla histórica ${oldAnchor}.`,
    };
  }
  return {
    id: null,
    estado: 'empate_preservado',
    nota: `Empate sin resolución inequívoca en ${maxPrin} lecturas principales (${leaders.join(', ')}).`,
  };
}

/**
 * Loads the five core curriculum, coverage, and itinerary CSV artifacts directly
 * from `programa/` (using `Programa_IA_temas_v1.4.csv` as the primary curriculum
 * source with embedded pedagogical difficulty and preserved v1.3 ordering), plus
 * optionally `catalogo_bibliografico.csv` for book metadata and
 * `profundidad_referencias_b030_b040.csv` for B030–B040 reference depth notes.
 * Does not persist a second curriculum source.
 */
export function loadCurriculum(repoRoot: string = DEFAULT_REPO_ROOT): CurriculumData {
  const programaDir = join(repoRoot, 'programa');
  const v14Rows = readCsv(join(programaDir, 'Programa_IA_temas_v1.4.csv'));
  const corrRows = readCsv(join(programaDir, 'correspondencias_curriculo_biblioteca.csv'));
  const covRows = readCsv(join(programaDir, 'resumen_cobertura_temas.csv'));
  const modRows = readCsv(join(programaDir, 'itinerario', 'etapas_y_modulos.csv'));
  const seqRows = readCsv(join(programaDir, 'itinerario', 'secuencia_temas.csv'));

  const seqById = new Map<string, Record<string, string>>();
  for (const row of seqRows) {
    if (seqById.has(row.tema_id)) {
      throw new Error(`Duplicate tema_id in secuencia_temas.csv: "${row.tema_id}".`);
    }
    seqById.set(row.tema_id, row);
  }

  const covById = new Map<string, Record<string, string>>();
  for (const row of covRows) {
    if (covById.has(row.tema_id)) {
      throw new Error(`Duplicate tema_id in resumen_cobertura_temas.csv: "${row.tema_id}".`);
    }
    covById.set(row.tema_id, row);
  }

  // Optional reference depth details for B030–B040 (never fabricated for other books)
  const depthPath = join(programaDir, 'profundidad_referencias_b030_b040.csv');
  const depthByRefKey = new Map<string, { categoria: string; nota: string }>();
  if (existsSync(depthPath)) {
    for (const row of readCsv(depthPath)) {
      const key = refKey(row.tema_id, row.libro_id, row.capitulo_id, row.seccion_id);
      depthByRefKey.set(key, {
        categoria: row.profundidad_categoria || '',
        nota: row.profundidad_nota || '',
      });
    }
  }

  // Bibliographic correspondences + books index
  const refsByTema = new Map<string, ReferenciaBibliografica[]>();
  const booksAcc = new Map<string, { titulo: string; count: number; temas: Set<string> }>();
  let correspondenciasSinCobertura = 0;
  let correspondenciasVerificacionLectura = 0;
  let correspondenciasVerificacionEstructura = 0;

  for (const row of corrRows) {
    if (row.estado_verificacion === 'verificada_lectura') correspondenciasVerificacionLectura += 1;
    else if (row.estado_verificacion === 'verificada_estructura') correspondenciasVerificacionEstructura += 1;
    if (row.tipo_cobertura === 'sin_cobertura') {
      correspondenciasSinCobertura += 1;
      continue;
    }
    const depth = depthByRefKey.get(
      refKey(row.tema_id, row.libro_id, row.capitulo_id, row.seccion_id)
    );
    const ref: ReferenciaBibliografica = {
      temaId: row.tema_id,
      libroId: row.libro_id,
      libroTitulo: row.libro_titulo,
      capituloId: row.capitulo_id,
      capituloNumero: row.capitulo_numero,
      capituloTitulo: row.capitulo_titulo,
      seccionId: row.seccion_id,
      seccionNumero: row.seccion_numero,
      seccionTitulo: row.seccion_titulo,
      seccionNivel: row.seccion_nivel,
      paginaFisicaInicio: parseOptionalInt(row.pagina_fisica_inicio),
      paginaFisicaFin: parseOptionalInt(row.pagina_fisica_fin),
      paginaImpresaInicio: parseOptionalInt(row.pagina_impresa_inicio),
      paginaImpresaFin: parseOptionalInt(row.pagina_impresa_fin),
      tipoCobertura: parseTipoCobertura(row.tipo_cobertura) as Exclude<TipoCobertura, 'sin_cobertura'>,
      tipoLectura: row.tipo_lectura,
      estadoVerificacion: row.estado_verificacion,
      fuenteEvidencia: row.fuente_evidencia,
      justificacion: row.justificacion,
      ...(depth
        ? {
            profundidadCategoria: depth.categoria || null,
            profundidadNota: depth.nota || null,
          }
        : {}),
    };
    const list = refsByTema.get(ref.temaId);
    if (list) list.push(ref);
    else refsByTema.set(ref.temaId, [ref]);

    if (ref.libroId) {
      const book = booksAcc.get(ref.libroId) ?? {
        titulo: ref.libroTitulo,
        count: 0,
        temas: new Set<string>(),
      };
      book.count += 1;
      book.temas.add(ref.temaId);
      booksAcc.set(ref.libroId, book);
    }
  }

  // Precompute per-module B001–B040 principal/complete counts for S2 anchor derivation
  const modTopicCounts = new Map<string, number>();
  const modPrincipalCounts = new Map<string, Map<string, number>>();
  const modCompleteCounts = new Map<string, Map<string, number>>();
  for (const sRow of seqRows) {
    if (sRow.tipo !== 'tema') continue;
    const mid = sRow.modulo_id;
    modTopicCounts.set(mid, (modTopicCounts.get(mid) ?? 0) + 1);
    const refs = refsByTema.get(sRow.tema_id) ?? [];
    for (const ref of refs) {
      if (!ref.libroId) continue;
      if (ref.tipoLectura === 'principal') {
        const pMap = modPrincipalCounts.get(mid) ?? new Map<string, number>();
        pMap.set(ref.libroId, (pMap.get(ref.libroId) ?? 0) + 1);
        modPrincipalCounts.set(mid, pMap);
      }
      if (ref.tipoCobertura === 'completa' || ref.tipoCobertura === 'completa_combinada') {
        const cMap = modCompleteCounts.get(mid) ?? new Map<string, number>();
        cMap.set(ref.libroId, (cMap.get(ref.libroId) ?? 0) + 1);
        modCompleteCounts.set(mid, cMap);
      }
    }
  }

  // Modules (Option A: derive effective anchor book from B001–B040 under S2 rule, preserving CSV)
  const modIdsSeen = new Set<string>();
  const modulos: Modulo[] = modRows.map((row) => {
    assertUniqueKey(modIdsSeen, row.modulo_id, 'modulo_id');
    const oldAnchor = row.libro_ancla_id || null;
    const anchor = resolveAnchorBookS2(
      modTopicCounts.get(row.modulo_id) ?? 0,
      oldAnchor,
      modPrincipalCounts.get(row.modulo_id) ?? new Map<string, number>(),
      modCompleteCounts.get(row.modulo_id) ?? new Map<string, number>()
    );
    return {
      id: row.modulo_id,
      ordenModulo: Number.parseInt(row.orden_modulo, 10),
      etapaId: parseEtapaId(row.etapa_id),
      track: row.track,
      prioridadPedagogica: row.prioridad_pedagogica,
      materiaId: row.materia_id,
      alcanceResumen: row.alcance_resumen,
      libroAnclaId: anchor.id,
      libroAnclaHistoricoId: oldAnchor,
      libroAnclaEstado: anchor.estado,
      libroAnclaNota: anchor.nota,
      prerreqModulosObligatoriosIds: splitPipeList(row.prerreq_modulos_obligatorios),
      prerreqModulosRecomendadosIds: splitPipeList(row.prerreq_modulos_recomendados),
      proyectoHitoId: row.proyecto_hito_id || null,
      criterioEntrada: row.criterio_entrada,
      criterioSalida: row.criterio_salida,
      temasIds: [],
    };
  });
  modulos.sort((a, b) => a.ordenModulo - b.ordenModulo);
  const modulosById = new Map(modulos.map((m) => [m.id, m]));

  // Records (temas + agrupadores)
  const recordIdsSeen = new Set<string>();
  const temas: Tema[] = [];
  const agrupadores: Agrupador[] = [];
  const registros: RegistroCurricular[] = [];
  const registrosById = new Map<string, RegistroCurricular>();

  for (const row of v14Rows) {
    assertUniqueKey(recordIdsSeen, row.tema_id, 'tema_id');
    const base: RegistroBase = {
      id: row.tema_id,
      areaId: row.area_id,
      materiaId: row.materia_id,
      materiaNombre: row.materia,
      tituloOriginal: row.tema_original,
      tituloNormalizado: row.tema_normalizado,
      tipo: row.tipo === 'agrupador' ? 'agrupador' : 'tema',
      padreId: row.padre_id || null,
      hijosIds: [],
      procedencia: row.procedencia,
      universidades: splitPipeList(row.universidades),
      recursosTemaIds: splitPipeList(row.recursos_tema_ids),
    };

    if (row.tipo === 'agrupador') {
      const agrupador: Agrupador = { ...base, tipo: 'agrupador' };
      agrupadores.push(agrupador);
      registros.push(agrupador);
      registrosById.set(agrupador.id, agrupador);
      continue;
    }

    if (row.tipo !== 'tema') {
      throw new Error(`Unexpected tipo "${row.tipo}" for tema_id "${row.tema_id}".`);
    }

    const seq = seqById.get(row.tema_id);
    if (!seq) {
      throw new Error(`Missing sequence record for tema_id "${row.tema_id}".`);
    }
    const cov = covById.get(row.tema_id);
    if (!cov) {
      throw new Error(`Missing coverage summary for tema_id "${row.tema_id}".`);
    }

    const ordenGlobal = parseOptionalInt(row.orden_global);
    const etapaId = parseEtapaId(row.etapa_id);
    const estadoConsolidado = parseTipoCobertura(cov.estado_cobertura_consolidado);
    const dificultad: DificultadTema | null = row.dificultad
      ? {
          temaId: row.tema_id,
          nivel: parseDificultadNivel(row.dificultad),
          orden: Number.parseInt(row.dificultad_orden, 10),
          cConceptual: Number.parseInt(row.c_conceptual, 10),
          cMatematica: Number.parseInt(row.c_matematica, 10),
          cTecnica: Number.parseInt(row.c_tecnica, 10),
          cPrerrequisitos: Number.parseInt(row.c_prerrequisitos, 10),
          estadoClasificacion: row.estado_clasificacion || '',
          justificacionBreve: row.justificacion_dificultad || '',
        }
      : null;
    const tema: Tema = {
      ...base,
      tipo: 'tema',
      url: temaUrl(row.tema_id),
      etapaId,
      moduloId: row.modulo_id,
      ordenModulo: Number.parseInt(row.orden_modulo, 10),
      ordenTema: Number.parseInt(row.orden_tema, 10),
      ordenGlobal,
      enRutaPrincipal: ordenGlobal !== null,
      prioridadPedagogica: seq.prioridad_pedagogica,
      rolTema: seq.rol_tema,
      prerreqObligatoriosIds: splitPipeList(seq.prerreq_obligatorios_ids),
      prerreqRecomendadosIds: splitPipeList(seq.prerreq_recomendados_ids),
      desbloqueaObligatoriosIds: [],
      desbloqueaRecomendadosIds: [],
      // Curated validated relations from secuencia_temas.csv (S6 removed the false-positive homonym pair)
      relacionadosIds: splitPipeList(seq.relacionados_validados_ids),
      evidenciaOrden: seq.evidencia_orden,
      justificacionOrden: seq.justificacion_breve,
      dificultad,
      cobertura: {
        temaId: row.tema_id,
        estadoConsolidado,
        librosIds: splitPipeList(cov.libros_ids),
        cantidadCorrespondencias: Number.parseInt(cov.cantidad_correspondencias || '0', 10),
        lecturaPrincipal: cov.lectura_principal || '',
        estadoVerificacionConsolidado: cov.estado_verificacion_consolidado || '',
        profundidadBibliografica: cov.profundidad_bibliografica || '',
        detalleProfundidad: cov.detalle_profundidad || '',
        deltaVsT64: cov.delta_vs_t64 || '',
        // Option A: derive current resource state from B001–B040 coverage, leaving secuencia_temas.csv untouched
        estadoRecurso: deriveEstadoRecurso(estadoConsolidado, seq.estado_recurso || '', etapaId),
      },
      referencias: refsByTema.get(row.tema_id) ?? [],
    };
    temas.push(tema);
    registros.push(tema);
    registrosById.set(tema.id, tema);
  }

  // Sort temas canonically: active route by ordenGlobal, then remaining by ordenModulo + ordenTema
  temas.sort((a, b) => {
    if (a.ordenGlobal !== null && b.ordenGlobal !== null) return a.ordenGlobal - b.ordenGlobal;
    if (a.ordenGlobal !== null) return -1;
    if (b.ordenGlobal !== null) return 1;
    if (a.ordenModulo !== b.ordenModulo) return a.ordenModulo - b.ordenModulo;
    if (a.ordenTema !== b.ordenTema) return a.ordenTema - b.ordenTema;
    return a.id.localeCompare(b.id);
  });

  const temasById = new Map(temas.map((t) => [t.id, t]));
  const agrupadoresById = new Map(agrupadores.map((a) => [a.id, a]));

  // Wire parent-child hierarchy (padre_id -> hijosIds)
  for (const reg of registros) {
    if (reg.padreId) {
      const parent = registrosById.get(reg.padreId);
      if (parent) parent.hijosIds.push(reg.id);
    }
  }

  // Wire reverse prerequisites (desbloquea)
  for (const tema of temas) {
    for (const prereqId of tema.prerreqObligatoriosIds) {
      const target = temasById.get(prereqId);
      if (target) target.desbloqueaObligatoriosIds.push(tema.id);
    }
    for (const prereqId of tema.prerreqRecomendadosIds) {
      const target = temasById.get(prereqId);
      if (target) target.desbloqueaRecomendadosIds.push(tema.id);
    }
  }

  // Wire module -> temasIds in approved pedagogical order
  for (const tema of temas) {
    const mod = modulosById.get(tema.moduloId);
    if (mod) mod.temasIds.push(tema.id);
  }
  for (const mod of modulos) {
    mod.temasIds.sort((a, b) => (temasById.get(a)!.ordenTema - temasById.get(b)!.ordenTema));
  }

  // Build materias
  const materiasAcc = new Map<
    string,
    {
      id: string;
      nombre: string;
      areaId: string;
      temasIds: string[];
      agrupadoresIds: string[];
      recursos: Set<string>;
      proyectos: Set<string>;
    }
  >();

  for (const row of v14Rows) {
    const acc = materiasAcc.get(row.materia_id) ?? {
      id: row.materia_id,
      nombre: row.materia,
      areaId: row.area_id,
      temasIds: [],
      agrupadoresIds: [],
      recursos: new Set<string>(),
      proyectos: new Set<string>(),
    };
    if (row.tipo === 'agrupador') acc.agrupadoresIds.push(row.tema_id);
    else acc.temasIds.push(row.tema_id);
    for (const r of splitPipeList(row.recursos_materia_ids)) acc.recursos.add(r);
    for (const p of splitPipeList(row.proyectos_materia_ids)) acc.proyectos.add(p);
    materiasAcc.set(row.materia_id, acc);
  }

  const modulosByMateria = new Map<string, Modulo[]>();
  for (const mod of modulos) {
    const list = modulosByMateria.get(mod.materiaId) ?? [];
    list.push(mod);
    modulosByMateria.set(mod.materiaId, list);
  }

  const materias: Materia[] = [...materiasAcc.values()]
    .map((acc) => {
      const matMods = (modulosByMateria.get(acc.id) ?? []).sort(
        (a, b) => a.ordenModulo - b.ordenModulo
      );
      const sortedTemas = [...acc.temasIds].sort((a, b) => {
        const ta = temasById.get(a)!;
        const tb = temasById.get(b)!;
        if (ta.ordenModulo !== tb.ordenModulo) return ta.ordenModulo - tb.ordenModulo;
        return ta.ordenTema - tb.ordenTema;
      });
      return {
        id: acc.id,
        nombre: acc.nombre,
        areaId: acc.areaId,
        url: materiaUrl(acc.id),
        modulosIds: matMods.map((m) => m.id),
        esDividida: matMods.length > 1,
        temasIds: sortedTemas,
        agrupadoresIds: [...acc.agrupadoresIds].sort(),
        recursosMateriaIds: [...acc.recursos].sort(),
        proyectosMateriaIds: [...acc.proyectos].sort(),
      };
    })
    .sort((a, b) => a.id.localeCompare(b.id));
  const materiasById = new Map(materias.map((m) => [m.id, m]));

  // Build areas
  const areaIds = [...new Set(materias.map((m) => m.areaId))].sort();
  const areas: Area[] = areaIds.map((areaId) => {
    const areaMaterias = materias.filter((m) => m.areaId === areaId);
    return {
      id: areaId,
      nombre: AREA_NAMES[areaId] ?? areaId,
      url: areaUrl(areaId),
      materiasIds: areaMaterias.map((m) => m.id),
      temasCount: areaMaterias.reduce((sum, m) => sum + m.temasIds.length, 0),
      agrupadoresCount: areaMaterias.reduce((sum, m) => sum + m.agrupadoresIds.length, 0),
    };
  });
  const areasById = new Map(areas.map((a) => [a.id, a]));

  // Build etapas
  const etapas: Etapa[] = STAGE_ORDER.map((id) => {
    const meta = STAGE_META[id];
    const stageMods = modulos.filter((m) => m.etapaId === id);
    return {
      id,
      nombre: meta.nombre,
      grupo: meta.grupo,
      orden: meta.orden,
      modulosIds: stageMods.map((m) => m.id),
      temasCount: stageMods.reduce((sum, m) => sum + m.temasIds.length, 0),
    };
  });
  const etapasById = new Map(etapas.map((e) => [e.id, e]));

  // Build libros (enriched optionally with read-only bibliographic metadata catalog)
  const catalogPath = join(programaDir, 'catalogo_bibliografico.csv');
  const catalogById = new Map<string, Record<string, string>>();
  if (existsSync(catalogPath)) {
    for (const row of readCsv(catalogPath)) {
      if (row.libro_id) catalogById.set(row.libro_id, row);
    }
  }

  const libros: LibroReferenciado[] = [...booksAcc.entries()]
    .map(([id, data]) => {
      const meta = catalogById.get(id);
      if (!meta) {
        return {
          id,
          titulo: data.titulo,
          correspondenciasCount: data.count,
          temasIds: [...data.temas].sort(),
        };
      }
      return {
        id,
        titulo: data.titulo,
        correspondenciasCount: data.count,
        temasIds: [...data.temas].sort(),
        tituloCompleto: meta.titulo_completo || data.titulo,
        autores: splitPipeList(meta.autores),
        anio: parseOptionalInt(meta.anio),
        edicion: meta.edicion || null,
        editorial: meta.editorial || null,
        isbn: meta.isbn || null,
        idioma: meta.idioma || null,
        paginasFisicas: parseOptionalInt(meta.paginas_fisicas),
        areaPrincipal: meta.area_principal || null,
        areasSecundarias: splitPipeList(meta.areas_secundarias),
      };
    })
    .sort((a, b) => a.id.localeCompare(b.id));
  const librosById = new Map(libros.map((l) => [l.id, l]));

  // Scan real educational content availability in ../temas (strictly read-only, excludes _* and .*)
  const contenidoIndex = scanContenidoDisponible(join(repoRoot, 'temas'));

  return {
    areas,
    areasById,
    materias,
    materiasById,
    modulos,
    modulosById,
    etapas,
    etapasById,
    temas,
    temasById,
    agrupadores,
    agrupadoresById,
    registros,
    registrosById,
    libros,
    librosById,
    correspondenciasTotales: corrRows.length,
    correspondenciasSinCobertura,
    correspondenciasVerificacionLectura,
    correspondenciasVerificacionEstructura,
    contenidoIndex,
  };
}

let cachedCurriculum: CurriculumData | null = null;

export function getCurriculum(): CurriculumData {
  if (!cachedCurriculum) {
    cachedCurriculum = loadCurriculum();
  }
  return cachedCurriculum;
}

export const getAreas = (c: CurriculumData = getCurriculum()): Area[] => c.areas;
export const getAreaById = (id: string, c: CurriculumData = getCurriculum()): Area | undefined =>
  c.areasById.get(id);

export const getMaterias = (c: CurriculumData = getCurriculum()): Materia[] => c.materias;
export const getMateriaById = (id: string, c: CurriculumData = getCurriculum()): Materia | undefined =>
  c.materiasById.get(id);
export const getMateriasByArea = (areaId: string, c: CurriculumData = getCurriculum()): Materia[] => {
  const area = c.areasById.get(areaId);
  if (!area) return [];
  return area.materiasIds.map((id) => c.materiasById.get(id)!);
};
export const getMateriasDivididas = (c: CurriculumData = getCurriculum()): Materia[] =>
  c.materias.filter((m) => m.esDividida);

export const getModulos = (c: CurriculumData = getCurriculum()): Modulo[] => c.modulos;
export const getModuloById = (id: string, c: CurriculumData = getCurriculum()): Modulo | undefined =>
  c.modulosById.get(id);
export const getModulosByMateria = (materiaId: string, c: CurriculumData = getCurriculum()): Modulo[] => {
  const materia = c.materiasById.get(materiaId);
  if (!materia) return [];
  return materia.modulosIds.map((id) => c.modulosById.get(id)!);
};
export const getModulosByEtapa = (etapaId: EtapaId, c: CurriculumData = getCurriculum()): Modulo[] => {
  const etapa = c.etapasById.get(etapaId);
  if (!etapa) return [];
  return etapa.modulosIds.map((id) => c.modulosById.get(id)!);
};

export const getEtapas = (c: CurriculumData = getCurriculum()): Etapa[] => c.etapas;
export const getEtapaById = (id: EtapaId, c: CurriculumData = getCurriculum()): Etapa | undefined =>
  c.etapasById.get(id);

export const getTemas = (c: CurriculumData = getCurriculum()): Tema[] => c.temas;
export const getAgrupadores = (c: CurriculumData = getCurriculum()): Agrupador[] => c.agrupadores;
export const getRegistrosCurriculares = (c: CurriculumData = getCurriculum()): RegistroCurricular[] =>
  c.registros;

export const getTemaById = (id: string, c: CurriculumData = getCurriculum()): Tema | undefined =>
  c.temasById.get(id);
export const getAgrupadorById = (id: string, c: CurriculumData = getCurriculum()): Agrupador | undefined =>
  c.agrupadoresById.get(id);
export const getRegistroById = (
  id: string,
  c: CurriculumData = getCurriculum()
): RegistroCurricular | undefined => c.registrosById.get(id);

export const getTemasByModulo = (moduloId: string, c: CurriculumData = getCurriculum()): Tema[] => {
  const mod = c.modulosById.get(moduloId);
  if (!mod) return [];
  return mod.temasIds.map((id) => c.temasById.get(id)!);
};

export const getRutaActiva = (c: CurriculumData = getCurriculum()): Tema[] =>
  c.temas.filter((t) => t.enRutaPrincipal && t.ordenGlobal !== null);

export const getTemasBajoDemanda = (c: CurriculumData = getCurriculum()): Tema[] =>
  c.temas.filter((t) => t.etapaId === 'ON_DEMAND');

export const getTemasDiferidos = (c: CurriculumData = getCurriculum()): Tema[] =>
  c.temas.filter((t) => t.etapaId === 'DEFERRED');

export const getTemaAnteriorGlobal = (
  temaId: string,
  c: CurriculumData = getCurriculum()
): Tema | null => {
  const tema = c.temasById.get(temaId);
  if (!tema || tema.ordenGlobal === null) return null;
  const active = getRutaActiva(c);
  const idx = active.findIndex((t) => t.id === temaId);
  return idx > 0 ? active[idx - 1] : null;
};

export const getTemaSiguienteGlobal = (
  temaId: string,
  c: CurriculumData = getCurriculum()
): Tema | null => {
  const tema = c.temasById.get(temaId);
  if (!tema || tema.ordenGlobal === null) return null;
  const active = getRutaActiva(c);
  const idx = active.findIndex((t) => t.id === temaId);
  return idx >= 0 && idx < active.length - 1 ? active[idx + 1] : null;
};

export const getPrerrequisitos = (
  temaId: string,
  c: CurriculumData = getCurriculum()
): { obligatorios: Tema[]; recomendados: Tema[] } => {
  const tema = c.temasById.get(temaId);
  if (!tema) return { obligatorios: [], recomendados: [] };
  return {
    obligatorios: tema.prerreqObligatoriosIds
      .map((id) => c.temasById.get(id))
      .filter((t): t is Tema => t !== undefined),
    recomendados: tema.prerreqRecomendadosIds
      .map((id) => c.temasById.get(id))
      .filter((t): t is Tema => t !== undefined),
  };
};

export const getDesbloqueos = (
  temaId: string,
  c: CurriculumData = getCurriculum()
): { obligatorios: Tema[]; recomendados: Tema[] } => {
  const tema = c.temasById.get(temaId);
  if (!tema) return { obligatorios: [], recomendados: [] };
  return {
    obligatorios: tema.desbloqueaObligatoriosIds
      .map((id) => c.temasById.get(id))
      .filter((t): t is Tema => t !== undefined),
    recomendados: tema.desbloqueaRecomendadosIds
      .map((id) => c.temasById.get(id))
      .filter((t): t is Tema => t !== undefined),
  };
};

export const getRelacionados = (temaId: string, c: CurriculumData = getCurriculum()): Tema[] => {
  const tema = c.temasById.get(temaId);
  if (!tema) return [];
  return tema.relacionadosIds
    .map((id) => c.temasById.get(id))
    .filter((t): t is Tema => t !== undefined);
};

export const getReferencias = (
  temaId: string,
  c: CurriculumData = getCurriculum()
): ReferenciaBibliografica[] => c.temasById.get(temaId)?.referencias ?? [];

export const getCobertura = (
  temaId: string,
  c: CurriculumData = getCurriculum()
): CoberturaTema | undefined => c.temasById.get(temaId)?.cobertura;

export const getLibros = (c: CurriculumData = getCurriculum()): LibroReferenciado[] => c.libros;
export const getLibroById = (
  libroId: string,
  c: CurriculumData = getCurriculum()
): LibroReferenciado | undefined => c.librosById.get(libroId);

export const getDisponibilidadContenido = (
  temaId: string,
  c: CurriculumData = getCurriculum()
): DisponibilidadContenido => {
  const rutaArchivo = c.contenidoIndex.get(temaId) ?? null;
  return {
    temaId,
    estado: rutaArchivo ? 'disponible' : 'pendiente',
    rutaArchivo,
  };
};

/**
 * Learning progress is intentionally decoupled from educational content files.
 * Never infer completion from the existence of Markdown/MDX files.
 */
export const getProgresoAprendizaje = (temaId: string): ProgresoAprendizaje => ({
  temaId,
  estado: 'no_registrado',
});

export function getCurriculumMetrics(c: CurriculumData = getCurriculum()): CurriculumMetrics {
  let temasRutaPrincipal = 0;
  let temasBajoDemanda = 0;
  let temasDiferidos = 0;
  let prerrequisitosObligatorios = 0;
  let prerrequisitosRecomendados = 0;
  let temasCoberturaCompleta = 0;
  let temasCoberturaCompletaCombinada = 0;
  let temasCoberturaParcial = 0;
  let temasSinCobertura = 0;
  let temasVerificacionLectura = 0;
  let temasVerificacionEstructura = 0;
  let relacionesTematicasValidadas = 0;
  let temasConContenidoDisponible = 0;
  let temasConDificultad = 0;

  for (const t of c.temas) {
    if (t.enRutaPrincipal) temasRutaPrincipal += 1;
    if (t.etapaId === 'ON_DEMAND') temasBajoDemanda += 1;
    if (t.etapaId === 'DEFERRED') temasDiferidos += 1;
    prerrequisitosObligatorios += t.prerreqObligatoriosIds.length;
    prerrequisitosRecomendados += t.prerreqRecomendadosIds.length;
    relacionesTematicasValidadas += t.relacionadosIds.length;
    if (t.cobertura.estadoConsolidado === 'completa') temasCoberturaCompleta += 1;
    else if (t.cobertura.estadoConsolidado === 'completa_combinada') {
      temasCoberturaCompletaCombinada += 1;
    } else if (t.cobertura.estadoConsolidado === 'parcial') temasCoberturaParcial += 1;
    else if (t.cobertura.estadoConsolidado === 'sin_cobertura') temasSinCobertura += 1;
    if (t.cobertura.estadoVerificacionConsolidado === 'verificada_lectura') {
      temasVerificacionLectura += 1;
    } else if (t.cobertura.estadoVerificacionConsolidado === 'verificada_estructura') {
      temasVerificacionEstructura += 1;
    }
    if (c.contenidoIndex.has(t.id)) temasConContenidoDisponible += 1;
    if (t.dificultad !== null) temasConDificultad += 1;
  }

  const temasCoberturaCompletaTotal = temasCoberturaCompleta + temasCoberturaCompletaCombinada;
  const temasConCobertura = temasCoberturaCompletaTotal + temasCoberturaParcial;

  return {
    areas: c.areas.length,
    materias: c.materias.length,
    materiasDivididas: c.materias.filter((m) => m.esDividida).length,
    modulos: c.modulos.length,
    etapas: c.etapas.length,
    temasEvaluables: c.temas.length,
    agrupadores: c.agrupadores.length,
    registrosTotales: c.registros.length,
    relacionesPadreHijo: c.registros.filter((r) => r.padreId !== null).length,
    temasRutaPrincipal,
    temasBajoDemanda,
    temasDiferidos,
    prerrequisitosObligatorios,
    prerrequisitosRecomendados,
    correspondenciasBibliograficas: c.correspondenciasTotales,
    correspondenciasConLibro: c.correspondenciasTotales - c.correspondenciasSinCobertura,
    correspondenciasSinCobertura: c.correspondenciasSinCobertura,
    correspondenciasVerificacionLectura: c.correspondenciasVerificacionLectura,
    correspondenciasVerificacionEstructura: c.correspondenciasVerificacionEstructura,
    librosReferenciados: c.libros.length,
    temasCoberturaCompleta,
    temasCoberturaCompletaCombinada,
    temasCoberturaCompletaTotal,
    temasCoberturaParcial,
    temasSinCobertura,
    temasConCobertura,
    temasVerificacionLectura,
    temasVerificacionEstructura,
    relacionesTematicasValidadas,
    temasConContenidoDisponible,
    temasConDificultad,
  };
}

function detectCycles(ids: string[], getPrereqs: (id: string) => string[]): string[] {
  const inDegree = new Map<string, number>();
  const dependents = new Map<string, string[]>();
  const idSet = new Set(ids);

  for (const id of ids) {
    inDegree.set(id, 0);
    dependents.set(id, []);
  }

  for (const id of ids) {
    for (const prereq of getPrereqs(id)) {
      if (!idSet.has(prereq)) continue;
      inDegree.set(id, (inDegree.get(id) ?? 0) + 1);
      dependents.get(prereq)!.push(id);
    }
  }

  const queue: string[] = [];
  for (const [id, deg] of inDegree.entries()) {
    if (deg === 0) queue.push(id);
  }

  let visited = 0;
  while (queue.length > 0) {
    const current = queue.shift()!;
    visited += 1;
    for (const next of dependents.get(current)!) {
      const nextDeg = inDegree.get(next)! - 1;
      inDegree.set(next, nextDeg);
      if (nextDeg === 0) queue.push(next);
    }
  }

  if (visited === ids.length) return [];
  return ids.filter((id) => (inDegree.get(id) ?? 0) > 0);
}

/**
 * Validates referential integrity, unique IDs, zero obligatory cycles,
 * pedagogical order invariants, split subjects, and canonical URL uniqueness.
 */
export function validateCurriculumIntegrity(
  c: CurriculumData = getCurriculum()
): CurriculumValidationResult {
  const errors: string[] = [];
  const metrics = getCurriculumMetrics(c);

  const expectedCounts: Array<[keyof CurriculumMetrics, number]> = [
    ['areas', 8],
    ['materias', 60],
    ['materiasDivididas', 5],
    ['modulos', 65],
    ['temasEvaluables', 577],
    ['agrupadores', 31],
    ['registrosTotales', 608],
    ['relacionesPadreHijo', 105],
    ['temasRutaPrincipal', 434],
    ['temasBajoDemanda', 72],
    ['temasDiferidos', 71],
    ['prerrequisitosObligatorios', 700],
    ['prerrequisitosRecomendados', 372],
    ['correspondenciasBibliograficas', 1766],
    ['correspondenciasConLibro', 1671],
    ['correspondenciasSinCobertura', 95],
    ['correspondenciasVerificacionLectura', 531],
    ['correspondenciasVerificacionEstructura', 1235],
    ['librosReferenciados', 40],
    ['temasCoberturaCompleta', 374],
    ['temasCoberturaCompletaCombinada', 6],
    ['temasCoberturaCompletaTotal', 380],
    ['temasCoberturaParcial', 102],
    ['temasSinCobertura', 95],
    ['temasConCobertura', 482],
    ['temasVerificacionLectura', 206],
    ['temasVerificacionEstructura', 371],
  ];

  for (const [key, expected] of expectedCounts) {
    if (metrics[key] !== expected) {
      errors.push(`Metric mismatch for ${key}: expected ${expected}, got ${metrics[key]}.`);
    }
  }

  // Referential integrity on registros (padre_id, area_id, materia_id)
  for (const reg of c.registros) {
    if (!c.areasById.has(reg.areaId)) errors.push(`Unknown area_id ${reg.areaId} on ${reg.id}`);
    if (!c.materiasById.has(reg.materiaId)) {
      errors.push(`Unknown materia_id ${reg.materiaId} on ${reg.id}`);
    }
    if (reg.padreId && !c.registrosById.has(reg.padreId)) {
      errors.push(`Unknown padre_id ${reg.padreId} on ${reg.id}`);
    }
  }

  // Canonical URLs unique across temas and disjoint from agrupadores
  const seenUrls = new Set<string>();
  for (const t of c.temas) {
    if (seenUrls.has(t.url)) errors.push(`Duplicate canonical URL: ${t.url}`);
    seenUrls.add(t.url);
    if (!c.modulosById.has(t.moduloId)) {
      errors.push(`Unknown modulo_id ${t.moduloId} on tema ${t.id}`);
    }
    for (const p of t.prerreqObligatoriosIds) {
      const target = c.temasById.get(p);
      if (!target) {
        errors.push(`Broken obligatory prereq ${p} -> ${t.id}`);
        continue;
      }
      if (t.enRutaPrincipal && !target.enRutaPrincipal) {
        errors.push(`Active tema ${t.id} depends obligatorily on non-active ${p} (${target.etapaId})`);
      }
      if (t.enRutaPrincipal && target.enRutaPrincipal && target.ordenGlobal! >= t.ordenGlobal!) {
        errors.push(
          `Pedagogical order violation: ${target.id} (orden=${target.ordenGlobal}) must precede ${t.id} (orden=${t.ordenGlobal})`
        );
      }
    }
    for (const p of t.prerreqRecomendadosIds) {
      if (!c.temasById.has(p)) errors.push(`Broken recommended prereq ${p} -> ${t.id}`);
    }
    for (const r of t.relacionadosIds) {
      if (!c.temasById.has(r)) errors.push(`Broken related topic ${r} on ${t.id}`);
    }
    for (const ref of t.referencias) {
      if (!c.temasById.has(ref.temaId)) errors.push(`Broken reference tema_id ${ref.temaId}`);
      if (!c.librosById.has(ref.libroId)) errors.push(`Broken libro_id ${ref.libroId}`);
    }
    const nonEmptyRefCount = t.referencias.length;
    if (t.cobertura.estadoConsolidado === 'sin_cobertura' && nonEmptyRefCount !== 0) {
      errors.push(`Tema ${t.id} marked sin_cobertura but has ${nonEmptyRefCount} references`);
    }
    if (t.cobertura.estadoConsolidado !== 'sin_cobertura' && nonEmptyRefCount !== t.cobertura.cantidadCorrespondencias) {
      errors.push(
        `Tema ${t.id} reference count mismatch: ${nonEmptyRefCount} vs resumen ${t.cobertura.cantidadCorrespondencias}`
      );
    }
  }

  // orden_global strictly contiguous 1..434 for active topics, null otherwise
  const activeOrders = c.temas
    .filter((t) => t.enRutaPrincipal)
    .map((t) => t.ordenGlobal!)
    .sort((a, b) => a - b);
  for (let i = 0; i < activeOrders.length; i += 1) {
    if (activeOrders[i] !== i + 1) {
      errors.push(`orden_global discontinuity at index ${i}: got ${activeOrders[i]}`);
      break;
    }
  }
  for (const t of c.temas) {
    if ((t.etapaId === 'ON_DEMAND' || t.etapaId === 'DEFERRED') && t.ordenGlobal !== null) {
      errors.push(`Non-active tema ${t.id} (${t.etapaId}) must not have orden_global=${t.ordenGlobal}`);
    }
  }

  // orden_modulo strictly contiguous 1..65 + module prereqs integrity
  const modOrders = c.modulos.map((m) => m.ordenModulo).sort((a, b) => a - b);
  for (let i = 0; i < modOrders.length; i += 1) {
    if (modOrders[i] !== i + 1) {
      errors.push(`orden_modulo discontinuity at index ${i}: got ${modOrders[i]}`);
      break;
    }
  }
  for (const m of c.modulos) {
    if (!c.materiasById.has(m.materiaId)) errors.push(`Unknown materia_id ${m.materiaId} on modulo ${m.id}`);
    for (const p of m.prerreqModulosObligatoriosIds) {
      if (!c.modulosById.has(p)) errors.push(`Broken obligatory module prereq ${p} -> ${m.id}`);
    }
    for (const p of m.prerreqModulosRecomendadosIds) {
      if (!c.modulosById.has(p)) errors.push(`Broken recommended module prereq ${p} -> ${m.id}`);
    }
  }

  // Obligatory cycle checks (topics & modules)
  const topicCycleNodes = detectCycles(
    c.temas.map((t) => t.id),
    (id) => c.temasById.get(id)!.prerreqObligatoriosIds
  );
  if (topicCycleNodes.length > 0) {
    errors.push(`Obligatory prerequisite cycle detected in topics: ${topicCycleNodes.join(', ')}`);
  }

  const moduleCycleNodes = detectCycles(
    c.modulos.map((m) => m.id),
    (id) => c.modulosById.get(id)!.prerreqModulosObligatoriosIds
  );
  if (moduleCycleNodes.length > 0) {
    errors.push(`Obligatory prerequisite cycle detected in modules: ${moduleCycleNodes.join(', ')}`);
  }

  // Split subjects check (expected 5 exact subjects, each split into -A and -B)
  const expectedSplits = ['A01-M08', 'A03-M25', 'A04-M29', 'A07-M53', 'A08-M60'];
  const actualSplits = c.materias.filter((m) => m.esDividida).map((m) => m.id).sort();
  if (JSON.stringify(actualSplits) !== JSON.stringify(expectedSplits)) {
    errors.push(`Split materias mismatch: expected ${expectedSplits.join(',')}, got ${actualSplits.join(',')}`);
  }

  return { ok: errors.length === 0, errors, metrics };
}
