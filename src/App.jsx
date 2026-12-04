import React, { useMemo, useState, useEffect, useRef } from "react";
import {
  HOY, EMPRESA, REGIONES, TIPOS, RUBROS, TIPOS_ORG, LICITACIONES, scrapeDetalle,
  ANEXOS_BASE, CAMPO_LABEL, REGLAS_INICIALES, evaluarRegla, CONTRATOS_INICIALES, contratoDesdeLicitacion,
} from "./data.js";

// ---------- utilidades ----------
const clp = (n) => "$" + Math.round(n).toLocaleString("es-CL");
const clpCorto = (n) => n >= 1e6 ? "$" + (n / 1e6).toLocaleString("es-CL", { maximumFractionDigits: 1 }) + " M" : clp(n);
const fecha = (s) => { if (!s || s.length < 10) return s; const [y, m, d] = s.split("-"); return `${d}-${m}-${y}`; };
const diasHasta = (s) => Math.ceil((new Date(s + "T12:00:00") - HOY) / 86400000);
const getCampo = (k) => k.startsWith("rep.") ? EMPRESA.representante[k.slice(4)] : EMPRESA[k];

function Badge({ tone = "gray", children }) { return <span className={`badge ${tone}`}>{children}</span>; }
function Dias({ s }) {
  const d = diasHasta(s);
  const tone = d < 0 ? "gray" : d <= 7 ? "red" : d <= 14 ? "amber" : "green";
  return <Badge tone={tone}>{d < 0 ? `hace ${-d} d` : d === 0 ? "hoy" : `en ${d} d`}</Badge>;
}
function Fit({ v }) {
  const tone = v >= 75 ? "green" : v >= 55 ? "amber" : "red";
  return (
    <div className={`fit ${tone}`}>
      <svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.9" className="track" /><circle cx="18" cy="18" r="15.9" className="bar" strokeDasharray={`${v} 100`} /></svg>
      <span>{v}</span>
    </div>
  );
}
function Empty({ icon, title, children, action }) {
  return <div className="empty"><div className="empty-icon">{icon}</div><h3>{title}</h3><p>{children}</p>{action}</div>;
}
function Toast({ msg }) { return msg ? <div className="toast">{msg}</div> : null; }

// ---------- App ----------
export default function App() {
  const [view, setView] = useState("buscador");
  const [seleccion, setSeleccion] = useState(new Set());
  const [detalles, setDetalles] = useState({});        // id -> detalle scrapeado
  const [scraping, setScraping] = useState({});        // id -> paso (0..5)
  const [enProceso, setEnProceso] = useState({});      // id -> estado de gestión
  const [contratos, setContratos] = useState(CONTRATOS_INICIALES);
  const [reglas, setReglas] = useState(REGLAS_INICIALES);
  const [toast, setToast] = useState("");
  const toastT = useRef();
  const notify = (m) => { setToast(m); clearTimeout(toastT.current); toastT.current = setTimeout(() => setToast(""), 2600); };

  const scrapear = (ids) => {
    ids.forEach((id, i) => {
      if (detalles[id] || scraping[id] !== undefined) return;
      for (let paso = 0; paso <= 5; paso++) {
        setTimeout(() => {
          if (paso < 5) setScraping((s) => ({ ...s, [id]: paso }));
          else {
            const l = LICITACIONES.find((x) => x.id === id);
            setDetalles((d) => ({ ...d, [id]: scrapeDetalle(l) }));
            setScraping((s) => { const n = { ...s }; delete n[id]; return n; });
          }
        }, i * 350 + paso * 450);
      }
    });
  };

  const iniciarProceso = (ids) => {
    setEnProceso((p) => {
      const n = { ...p };
      ids.forEach((id) => {
        if (!n[id]) n[id] = { anexos: Object.fromEntries(ANEXOS_BASE.map((a) => [a.id, "pendiente"])), oferta: "", analisis: null, estado: "En preparación", inicio: HOY.toISOString().slice(0, 10) };
      });
      return n;
    });
    notify(`${ids.length} licitación(es) pasaron a gestión`);
    setView("gestion");
  };

  const adjudicar = (id) => {
    const l = LICITACIONES.find((x) => x.id === id);
    const p = enProceso[id];
    setContratos((c) => c.some((x) => x.id === id) ? c : [contratoDesdeLicitacion(l, detalles[id], Number(p.oferta) || null), ...c]);
    setEnProceso((e) => ({ ...e, [id]: { ...e[id], estado: "Adjudicada" } }));
    notify("Contrato creado en Seguimiento");
  };

  const nScrap = Object.keys(detalles).length;
  const nProc = Object.values(enProceso).filter((x) => x.estado !== "Adjudicada").length;
  const alertasContratos = contratos.reduce((acc, c) => acc + alertasDe(c).length, 0);

  const nav = [
    { id: "buscador", label: "Buscador", icon: "⌕", count: seleccion.size || null, group: "Prospección" },
    { id: "selector", label: "Selector inteligente", icon: "✦", count: nScrap || null, group: "Prospección" },
    { id: "gestion", label: "Gestión de licitación", icon: "▤", count: nProc || null, group: "Postulación" },
    { id: "reglas", label: "Reglas de análisis", icon: "≡", group: "Postulación" },
    { id: "seguimiento", label: "Seguimiento de contratos", icon: "◷", count: alertasContratos || null, alert: true, group: "Ejecución" },
    { id: "empresa", label: "Datos de la empresa", icon: "◫", group: "Configuración" },
  ];

  return (
    <div className="app">
      <aside className="side">
        <div className="brand"><div className="logo">L</div><div><b>LicitaFlow</b><small>Mockup · datos ficticios</small></div></div>
        {["Prospección", "Postulación", "Ejecución", "Configuración"].map((g) => (
          <div key={g} className="navgroup">
            <div className="navtitle">{g}</div>
            {nav.filter((n) => n.group === g).map((n) => (
              <button key={n.id} className={`navitem ${view === n.id ? "on" : ""}`} onClick={() => setView(n.id)}>
                <span className="ico">{n.icon}</span>{n.label}
                {n.count ? <span className={`count ${n.alert ? "alert" : ""}`}>{n.count}</span> : null}
              </button>
            ))}
          </div>
        ))}
        <div className="side-foot">
          <div className="avatar">CR</div>
          <div><b>{EMPRESA.razonSocial}</b><small>{EMPRESA.rut}</small></div>
        </div>
      </aside>
      <main className="main">
        {view === "buscador" && <Buscador seleccion={seleccion} setSeleccion={setSeleccion} detalles={detalles} scraping={scraping} scrapear={scrapear} irSelector={() => setView("selector")} />}
        {view === "selector" && <Selector detalles={detalles} scraping={scraping} enProceso={enProceso} iniciarProceso={iniciarProceso} irBuscador={() => setView("buscador")} />}
        {view === "gestion" && <Gestion enProceso={enProceso} setEnProceso={setEnProceso} detalles={detalles} reglas={reglas} adjudicar={adjudicar} notify={notify} irSelector={() => setView("selector")} irReglas={() => setView("reglas")} />}
        {view === "reglas" && <Reglas reglas={reglas} setReglas={setReglas} notify={notify} />}
        {view === "seguimiento" && <Seguimiento contratos={contratos} setContratos={setContratos} notify={notify} />}
        {view === "empresa" && <Empresa />}
      </main>
      <Toast msg={toast} />
    </div>
  );
}

function Header({ title, sub, children }) {
  return <header className="head"><div><h1>{title}</h1>{sub && <p>{sub}</p>}</div><div className="head-actions">{children}</div></header>;
}

// ---------- 1. Buscador ----------
const PASOS_SCRAPER = ["Ficha de la licitación", "Bases administrativas y técnicas", "Anexos", "Foro de preguntas", "Extrayendo datos clave"];

function Buscador({ seleccion, setSeleccion, detalles, scraping, scrapear, irSelector }) {
  const [q, setQ] = useState("");
  const [f, setF] = useState({ region: "", tipo: "", rubro: "", tipoOrg: "", min: "", max: "", cierreMax: "" });
  const [orden, setOrden] = useState("cierre");
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));
  const nFiltros = Object.values(f).filter(Boolean).length;

  const resultados = useMemo(() => {
    const terms = q.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").split(/\s+/).filter(Boolean);
    let r = LICITACIONES.filter((l) => {
      const hay = (l.nombre + " " + l.organismo + " " + l.descripcion + " " + l.id + " " + l.rubro).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      if (!terms.every((t) => hay.includes(t))) return false;
      if (f.region && l.region !== f.region) return false;
      if (f.tipo && l.tipo !== f.tipo) return false;
      if (f.rubro && l.rubro !== f.rubro) return false;
      if (f.tipoOrg && l.tipoOrg !== f.tipoOrg) return false;
      if (f.min && l.monto < Number(f.min) * 1e6) return false;
      if (f.max && l.monto > Number(f.max) * 1e6) return false;
      if (f.cierreMax && diasHasta(l.cierre) > Number(f.cierreMax)) return false;
      return true;
    });
    r.sort((a, b) => orden === "monto" ? b.monto - a.monto : orden === "publicacion" ? b.publicacion.localeCompare(a.publicacion) : a.cierre.localeCompare(b.cierre));
    return r;
  }, [q, f, orden]);

  const toggle = (id) => setSeleccion((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const todos = resultados.length > 0 && resultados.every((l) => seleccion.has(l.id));
  const toggleTodos = () => setSeleccion((s) => { const n = new Set(s); resultados.forEach((l) => todos ? n.delete(l.id) : n.add(l.id)); return n; });
  const sel = [...seleccion];
  const pendientes = sel.filter((id) => !detalles[id] && scraping[id] === undefined);
  const enCurso = Object.keys(scraping);

  return (
    <>
      <Header title="Buscador de licitaciones" sub="Filtros duros: solo se muestran las licitaciones que cumplen todas las condiciones.">
        <span className="muted small">Fuente: Mercado Público (simulado) · actualizado hoy 08:00</span>
      </Header>

      <div className="searchbar">
        <span className="sicon">⌕</span>
        <input autoFocus placeholder="Buscar por palabra clave, organismo o código (ej: plataforma web, municipalidad, LQ26)…" value={q} onChange={(e) => setQ(e.target.value)} />
        {q && <button className="ghost sm" onClick={() => setQ("")}>Limpiar</button>}
      </div>

      <div className="filters">
        <Sel label="Región" v={f.region} on={(v) => set("region", v)} opts={REGIONES} />
        <Sel label="Tipo" v={f.tipo} on={(v) => set("tipo", v)} opts={Object.keys(TIPOS)} fmt={(k) => TIPOS[k]} />
        <Sel label="Rubro" v={f.rubro} on={(v) => set("rubro", v)} opts={RUBROS} />
        <Sel label="Organismo" v={f.tipoOrg} on={(v) => set("tipoOrg", v)} opts={TIPOS_ORG} />
        <label className="fld num"><span>Monto mín. (M$)</span><input type="number" value={f.min} onChange={(e) => set("min", e.target.value)} placeholder="0" /></label>
        <label className="fld num"><span>Monto máx. (M$)</span><input type="number" value={f.max} onChange={(e) => set("max", e.target.value)} placeholder="∞" /></label>
        <Sel label="Cierra en" v={f.cierreMax} on={(v) => set("cierreMax", v)} opts={["7", "14", "21", "30"]} fmt={(k) => `≤ ${k} días`} />
        {nFiltros > 0 && <button className="ghost sm" onClick={() => setF({ region: "", tipo: "", rubro: "", tipoOrg: "", min: "", max: "", cierreMax: "" })}>Quitar filtros ({nFiltros})</button>}
      </div>

      <div className="toolbar">
        <div><b>{resultados.length}</b> resultados · <b>{seleccion.size}</b> seleccionadas</div>
        <div className="row gap">
          <label className="fld inline"><span>Ordenar</span>
            <select value={orden} onChange={(e) => setOrden(e.target.value)}>
              <option value="cierre">Cierre más próximo</option><option value="monto">Mayor monto</option><option value="publicacion">Más recientes</option>
            </select>
          </label>
          <button className="primary" disabled={!pendientes.length} onClick={() => scrapear(pendientes)}>
            ⇣ Obtener información completa {pendientes.length ? `(${pendientes.length})` : ""}
          </button>
          <button disabled={!Object.keys(detalles).length} onClick={irSelector}>Ir al selector →</button>
        </div>
      </div>

      {enCurso.length > 0 && (
        <div className="card scraper">
          <div className="row between"><b>Scraper en ejecución</b><span className="muted small">{enCurso.length} en cola</span></div>
          {enCurso.map((id) => (
            <div key={id} className="scrap-row">
              <code>{id}</code>
              <div className="steps">{PASOS_SCRAPER.map((p, i) => <span key={p} className={i < scraping[id] ? "done" : i === scraping[id] ? "now" : ""}>{p}</span>)}</div>
            </div>
          ))}
        </div>
      )}

      <div className="card nopad">
        <table className="tbl">
          <thead><tr>
            <th className="w0"><input type="checkbox" checked={todos} onChange={toggleTodos} /></th>
            <th>Licitación</th><th>Organismo</th><th>Tipo</th><th className="r">Monto estimado</th><th>Cierre</th><th>Info</th>
          </tr></thead>
          <tbody>
            {resultados.map((l) => (
              <tr key={l.id} className={seleccion.has(l.id) ? "sel" : ""} onClick={() => toggle(l.id)}>
                <td className="w0" onClick={(e) => e.stopPropagation()}><input type="checkbox" checked={seleccion.has(l.id)} onChange={() => toggle(l.id)} /></td>
                <td><div className="t1">{l.nombre}</div><div className="t2"><code>{l.id}</code> · {l.rubro}</div></td>
                <td><div className="t1 sm">{l.organismo}</div><div className="t2">{l.region}</div></td>
                <td><Badge tone="blue">{l.tipo}</Badge></td>
                <td className="r mono">{clpCorto(l.monto)}</td>
                <td><div className="t1 sm">{fecha(l.cierre)}</div><Dias s={l.cierre} /></td>
                <td>{detalles[l.id] ? <Badge tone="green">✓ Completa</Badge> : scraping[l.id] !== undefined ? <Badge tone="amber">Obteniendo…</Badge> : <Badge>Ficha básica</Badge>}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!resultados.length && <Empty icon="⌕" title="Sin resultados">Ninguna licitación cumple todos los filtros. Prueba quitando alguno.</Empty>}
      </div>
    </>
  );
}

function Sel({ label, v, on, opts, fmt = (x) => x }) {
  return (
    <label className={`fld ${v ? "active" : ""}`}><span>{label}</span>
      <select value={v} onChange={(e) => on(e.target.value)}>
        <option value="">Todas</option>
        {opts.map((o) => <option key={o} value={o}>{fmt(o)}</option>)}
      </select>
    </label>
  );
}

// ---------- 2. Selector inteligente ----------
function Selector({ detalles, scraping, enProceso, iniciarProceso, irBuscador }) {
  const ids = Object.keys(detalles);
  const [marcadas, setMarcadas] = useState(new Set());
  const [abierta, setAbierta] = useState(null);
  const [orden, setOrden] = useState("fit");
  const lista = ids.map((id) => ({ l: LICITACIONES.find((x) => x.id === id), d: detalles[id] }))
    .sort((a, b) => orden === "fit" ? b.d.fit - a.d.fit : orden === "monto" ? b.l.monto - a.l.monto : a.l.cierre.localeCompare(b.l.cierre));
  const toggle = (id) => setMarcadas((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });

  if (!ids.length) return (
    <>
      <Header title="Selector inteligente" sub="Análisis automático de las licitaciones con información completa." />
      <Empty icon="✦" title="Aún no hay licitaciones analizadas" action={<button className="primary" onClick={irBuscador}>Ir al buscador</button>}>
        {Object.keys(scraping).length ? "El scraper está trabajando; los resultados aparecerán aquí en unos segundos." : "Selecciona licitaciones en el buscador y pulsa “Obtener información completa”."}
      </Empty>
    </>
  );

  const det = abierta && lista.find((x) => x.l.id === abierta);

  return (
    <>
      <Header title="Selector inteligente" sub="Revisión de bases, anexos y foro para cada licitación. Puntaje de afinidad calculado contra el perfil de la empresa.">
        <label className="fld inline"><span>Ordenar</span>
          <select value={orden} onChange={(e) => setOrden(e.target.value)}><option value="fit">Afinidad</option><option value="monto">Monto</option><option value="cierre">Cierre</option></select>
        </label>
        <button className="primary" disabled={!marcadas.size} onClick={() => { iniciarProceso([...marcadas]); setMarcadas(new Set()); }}>
          Iniciar proceso de licitación {marcadas.size ? `(${marcadas.size})` : ""}
        </button>
      </Header>

      <div className="cards">
        {lista.map(({ l, d }) => {
          const yaEn = !!enProceso[l.id];
          return (
            <div key={l.id} className={`card lic ${marcadas.has(l.id) ? "picked" : ""}`}>
              <div className="row between top">
                <div className="grow">
                  <div className="t2"><code>{l.id}</code> · {l.organismo}</div>
                  <h3>{l.nombre}</h3>
                </div>
                <Fit v={d.fit} />
              </div>
              <div className="kpis">
                <div><small>Monto</small><b>{clpCorto(l.monto)}</b></div>
                <div><small>Cierre</small><b>{fecha(l.cierre)}</b> <Dias s={l.cierre} /></div>
                <div><small>Plazo</small><b>{d.plazoEjecucion} días</b></div>
                <div><small>Precio pondera</small><b>{d.criterios[0].peso}%</b></div>
              </div>
              <p className="resumen">{d.resumen}</p>
              <div className="cols2">
                <div>
                  <h4>Requisitos clave</h4>
                  <ul className="ticks">{d.requisitos.slice(0, 4).map((r) => <li key={r}>{r}</li>)}</ul>
                </div>
                <div>
                  <h4>Alertas</h4>
                  <ul className="warns">{d.riesgos.slice(0, 3).map((r) => <li key={r}>{r}</li>)}</ul>
                </div>
              </div>
              <div className="row between foot">
                <button className="ghost sm" onClick={() => setAbierta(l.id)}>Ver ficha completa</button>
                {yaEn ? <Badge tone="blue">En gestión</Badge> : (
                  <label className="pick"><input type="checkbox" checked={marcadas.has(l.id)} onChange={() => toggle(l.id)} /> Me interesa</label>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {det && <FichaModal l={det.l} d={det.d} onClose={() => setAbierta(null)} />}
    </>
  );
}

function FichaModal({ l, d, onClose }) {
  useEffect(() => { const k = (e) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [onClose]);
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="row between top"><div><div className="t2"><code>{l.id}</code> · {TIPOS[l.tipo]}</div><h2>{l.nombre}</h2><div className="muted">{l.organismo} · {l.region}</div></div><button className="ghost" onClick={onClose}>✕</button></div>
        <div className="grid3">
          <Info k="Monto estimado" v={clp(l.monto)} />
          <Info k="Garantía seriedad" v={d.garantiaSeriedad ? `${d.garantiaSeriedad}% · ${clp(l.monto * d.garantiaSeriedad / 100)}` : "No aplica"} />
          <Info k="Garantía fiel cumplimiento" v={d.garantiaFiel ? `${d.garantiaFiel}% del contrato` : "No aplica"} />
          <Info k="Multa por atraso" v={`${d.multaDiaria}% diario`} />
          <Info k="Experiencia mínima" v={`${d.experienciaMin} años`} />
          <Info k="Visita a terreno" v={d.visitaTerreno ? "Obligatoria" : "No"} />
        </div>
        <h4>Calendario</h4>
        <div className="timeline-h">
          {[["Publicación", l.publicacion], ["Fin preguntas", d.fechas.preguntas], ["Respuestas", d.fechas.respuestas], ["Cierre ofertas", d.fechas.cierre], ["Adjudicación est.", d.fechas.adjudicacion]].map(([k, v]) => (
            <div key={k} className={diasHasta(v) < 0 ? "past" : ""}><span className="dot" /><b>{k}</b><small>{fecha(v)}</small></div>
          ))}
        </div>
        <h4>Criterios de evaluación</h4>
        {d.criterios.map((c) => <div key={c.nombre} className="crit"><span>{c.nombre}</span><div className="barra"><i style={{ width: c.peso + "%" }} /></div><b>{c.peso}%</b></div>)}
        <h4>Documentos obtenidos por el scraper</h4>
        <div className="docs">{d.documentos.map((x) => <div key={x.nombre} className="doc"><span className="ext">{x.nombre.split(".").pop()}</span><div><b>{x.nombre}</b><small>{x.tipo} · {x.paginas} pág.</small></div></div>)}</div>
        <div className="muted small" style={{ marginTop: 12 }}>Contacto: {d.contacto.nombre} · {d.contacto.email}</div>
      </div>
    </div>
  );
}
const Info = ({ k, v }) => <div className="info"><small>{k}</small><b>{v}</b></div>;

// ---------- 3. Gestión ----------
function Gestion({ enProceso, setEnProceso, detalles, reglas, adjudicar, notify, irSelector, irReglas }) {
  const ids = Object.keys(enProceso);
  const [activa, setActiva] = useState(ids[0]);
  const [tab, setTab] = useState("anexos");
  useEffect(() => { if (!activa || !enProceso[activa]) setActiva(ids[0]); }, [ids.join()]);

  if (!ids.length) return (
    <>
      <Header title="Gestión de licitación" sub="Preparación de la oferta: anexos y análisis de documentos." />
      <Empty icon="▤" title="No hay licitaciones en proceso" action={<button className="primary" onClick={irSelector}>Ir al selector</button>}>
        Marca “Me interesa” en el selector inteligente e inicia el proceso.
      </Empty>
    </>
  );
  const l = LICITACIONES.find((x) => x.id === activa) || LICITACIONES.find((x) => x.id === ids[0]);
  const p = enProceso[l.id];
  const d = detalles[l.id];
  const upd = (patch) => setEnProceso((e) => ({ ...e, [l.id]: { ...e[l.id], ...patch } }));
  const nListos = Object.values(p.anexos).filter((x) => x === "revisado").length;
  const progreso = Math.round(((nListos / ANEXOS_BASE.length) * 70) + (p.analisis ? 30 : 0));

  return (
    <>
      <Header title="Gestión de licitación" sub="Completa los anexos con los datos de la empresa y valida las bases contra tus reglas." />
      <div className="split">
        <div className="list">
          {ids.map((id) => {
            const x = LICITACIONES.find((y) => y.id === id); const e = enProceso[id];
            const pr = Math.round((Object.values(e.anexos).filter((v) => v === "revisado").length / ANEXOS_BASE.length) * 70 + (e.analisis ? 30 : 0));
            return (
              <button key={id} className={`litem ${id === l.id ? "on" : ""}`} onClick={() => setActiva(id)}>
                <div className="t2"><code>{id}</code></div>
                <div className="t1 sm">{x.nombre}</div>
                <div className="row between"><Badge tone={e.estado === "Adjudicada" ? "green" : e.estado === "Oferta enviada" ? "blue" : "amber"}>{e.estado}</Badge><Dias s={x.cierre} /></div>
                <div className="mini"><i style={{ width: pr + "%" }} /></div>
              </button>
            );
          })}
        </div>
        <div className="detail">
          <div className="card">
            <div className="row between top">
              <div className="grow"><div className="t2"><code>{l.id}</code> · {l.organismo}</div><h2>{l.nombre}</h2>
                <div className="row gap wrap small muted"><span>Cierre {fecha(l.cierre)} 15:00</span><span>·</span><span>Monto est. {clp(l.monto)}</span><span>·</span><span>Preguntas hasta {fecha(d.fechas.preguntas)}</span></div>
              </div>
              <div className="prog"><b>{progreso}%</b><small>preparado</small></div>
            </div>
            <div className="row gap" style={{ marginTop: 14 }}>
              {p.estado === "En preparación" && <button className="primary" disabled={progreso < 100} title={progreso < 100 ? "Completa anexos y análisis" : ""} onClick={() => { upd({ estado: "Oferta enviada" }); notify("Oferta marcada como enviada"); }}>Marcar oferta como enviada</button>}
              {p.estado === "Oferta enviada" && <><button className="primary" onClick={() => adjudicar(l.id)}>Simular adjudicación ✓</button><button onClick={() => { upd({ estado: "No adjudicada" }); notify("Marcada como no adjudicada"); }}>No adjudicada</button></>}
              {p.estado === "Adjudicada" && <Badge tone="green">Adjudicada · ver en Seguimiento</Badge>}
              {p.estado === "No adjudicada" && <Badge tone="red">No adjudicada</Badge>}
              {progreso < 100 && p.estado === "En preparación" && <span className="muted small">Faltan {ANEXOS_BASE.length - nListos} anexo(s) por revisar{p.analisis ? "" : " y el análisis de bases"}.</span>}
            </div>
          </div>

          <div className="tabs">
            {[["anexos", "Anexos"], ["analisis", "Análisis de documentos"], ["docs", "Documentos"]].map(([k, v]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{v}</button>)}
          </div>
          {tab === "anexos" && <Anexos l={l} p={p} upd={upd} notify={notify} />}
          {tab === "analisis" && <Analisis l={l} d={d} p={p} upd={upd} reglas={reglas} irReglas={irReglas} />}
          {tab === "docs" && <div className="card"><div className="docs">{d.documentos.map((x) => <div key={x.nombre} className="doc"><span className="ext">{x.nombre.split(".").pop()}</span><div><b>{x.nombre}</b><small>{x.tipo} · {x.paginas} pág. · descargado por scraper</small></div></div>)}</div></div>}
        </div>
      </div>
    </>
  );
}

function Anexos({ l, p, upd, notify }) {
  const [ver, setVer] = useState("a1");
  const a = ANEXOS_BASE.find((x) => x.id === ver);
  const setEstado = (id, est) => upd({ anexos: { ...p.anexos, [id]: est } });
  const autoTodos = () => {
    const n = { ...p.anexos };
    ANEXOS_BASE.forEach((x) => { if (n[x.id] === "pendiente" && !(x.id === "a6" && !p.oferta)) n[x.id] = "autocompletado"; });
    upd({ anexos: n }); notify("Anexos autocompletados con datos de la empresa");
  };
  const tone = { pendiente: "gray", autocompletado: "amber", revisado: "green" };
  const est = p.anexos[a.id];

  return (
    <div className="anexos">
      <div className="card nopad">
        <div className="row between pad"><b>Anexos requeridos</b><button className="sm" onClick={autoTodos}>✦ Autocompletar todos</button></div>
        {ANEXOS_BASE.map((x) => (
          <button key={x.id} className={`arow ${ver === x.id ? "on" : ""}`} onClick={() => setVer(x.id)}>
            <span>{x.nombre}</span><Badge tone={tone[p.anexos[x.id]]}>{p.anexos[x.id]}</Badge>
          </button>
        ))}
        <div className="pad rep">
          <h4>Datos que se usan</h4>
          <div className="kv"><span>Empresa</span><b>{EMPRESA.razonSocial}</b></div>
          <div className="kv"><span>RUT empresa</span><b>{EMPRESA.rut}</b></div>
          <div className="kv"><span>Representante</span><b>{EMPRESA.representante.nombre}</b></div>
          <div className="kv"><span>RUT representante</span><b>{EMPRESA.representante.rut}</b></div>
        </div>
      </div>

      <div className="card paper">
        <div className="row between">
          <div className="t2">Vista previa · {l.id}</div>
          <div className="row gap">
            {est === "pendiente" && <button className="sm primary" disabled={a.id === "a6" && !p.oferta} onClick={() => { setEstado(a.id, "autocompletado"); notify("Anexo autocompletado"); }}>✦ Autocompletar</button>}
            {est === "autocompletado" && <button className="sm primary" onClick={() => { setEstado(a.id, "revisado"); notify("Anexo marcado como revisado"); }}>✓ Marcar revisado</button>}
            {est !== "pendiente" && <button className="sm" onClick={() => notify("Descarga simulada: " + a.nombre.split(" — ")[0] + ".docx")}>⇣ .docx</button>}
          </div>
        </div>
        <div className="doc-paper">
          <div className="doc-h"><small>{l.organismo.toUpperCase()}</small><b>{a.nombre.toUpperCase()}</b><small>Licitación {l.id} · {l.nombre}</small></div>
          {a.id === "a6" && (
            <label className="fld block" style={{ marginBottom: 14 }}><span>Monto a ofertar (CLP, IVA incluido) — referencia: {clp(l.monto)}</span>
              <input type="number" value={p.oferta} placeholder={String(Math.round(l.monto * 0.94))} onChange={(e) => upd({ oferta: e.target.value })} />
            </label>
          )}
          {a.campos.map((c) => <Campo key={c} c={c} lleno={est !== "pendiente"} oferta={p.oferta} />)}
          {a.id === "a3" && <p className="legal">El representante legal declara bajo juramento que la empresa no se encuentra afecta a las inhabilidades del artículo 4° de la Ley N° 19.886, ni ha sido condenada por prácticas antisindicales o delitos concursales en los últimos dos años.</p>}
          <div className="firma"><div className="linea" /><small>{est !== "pendiente" ? EMPRESA.representante.nombre : "Nombre y firma del representante legal"}</small><small>{est !== "pendiente" ? "RUT " + EMPRESA.representante.rut : ""}</small></div>
        </div>
      </div>
    </div>
  );
}

function Campo({ c, lleno, oferta }) {
  if (c === "experiencia") return (
    <table className="tbl mini-t"><thead><tr><th>Cliente</th><th>Proyecto</th><th>Año</th><th className="r">Monto</th></tr></thead>
      <tbody>{lleno ? EMPRESA.experiencia.map((e) => <tr key={e.proyecto}><td>{e.cliente}</td><td>{e.proyecto}</td><td>{e.anio}</td><td className="r">{clp(e.monto)}</td></tr>) : [0, 1, 2].map((i) => <tr key={i}><td className="blank" colSpan={4}>&nbsp;</td></tr>)}</tbody></table>
  );
  if (c === "equipo") return (
    <table className="tbl mini-t"><thead><tr><th>Nombre</th><th>Rol</th><th className="r">Años exp.</th></tr></thead>
      <tbody>{lleno ? EMPRESA.equipo.map((e) => <tr key={e.nombre}><td>{e.nombre}</td><td>{e.rol}</td><td className="r">{e.anios}</td></tr>) : [0, 1, 2].map((i) => <tr key={i}><td className="blank" colSpan={3}>&nbsp;</td></tr>)}</tbody></table>
  );
  const v = c === "oferta" ? (oferta ? clp(Number(oferta)) : "") : getCampo(c);
  return <div className="campo"><span>{CAMPO_LABEL[c]}</span><b className={lleno && v ? "filled" : "blank"}>{lleno ? v : ""}</b></div>;
}

function Analisis({ l, d, p, upd, reglas, irReglas }) {
  const [corriendo, setCorriendo] = useState(false);
  const activas = reglas.filter((r) => r.activa);
  const correr = () => {
    setCorriendo(true);
    setTimeout(() => {
      upd({ analisis: { fecha: new Date().toLocaleString("es-CL"), res: activas.map((r) => ({ regla: r, ...evaluarRegla(r, d) })) } });
      setCorriendo(false);
    }, 1600);
  };
  const res = p.analisis?.res || [];
  const cnt = (e) => res.filter((x) => x.estado === e).length;
  const label = { cumple: "Cumple", revisar: "Revisar", no_cumple: "No cumple" };
  const tone = { cumple: "green", revisar: "amber", no_cumple: "red" };

  return (
    <div className="card">
      <div className="row between">
        <div><b>Análisis de bases contra {activas.length} reglas activas</b><div className="muted small">Se revisan {d.documentos.length} documentos ({d.documentos.reduce((a, x) => a + x.paginas, 0)} páginas).</div></div>
        <div className="row gap"><button className="ghost sm" onClick={irReglas}>Editar reglas</button><button className="primary" onClick={correr} disabled={corriendo}>{corriendo ? "Analizando…" : p.analisis ? "Volver a analizar" : "Analizar documentos"}</button></div>
      </div>
      {corriendo && <div className="loading"><i /></div>}
      {p.analisis && !corriendo && (
        <>
          <div className="summary">
            <div className="s green"><b>{cnt("cumple")}</b><small>Cumple</small></div>
            <div className="s amber"><b>{cnt("revisar")}</b><small>Revisar</small></div>
            <div className="s red"><b>{cnt("no_cumple")}</b><small>No cumple</small></div>
            <div className="verdict">{cnt("no_cumple") === 0 ? "✓ Sin bloqueos: se puede postular." : `⚠ ${cnt("no_cumple")} regla(s) de severidad alta/media no se cumplen. Evaluar antes de postular.`}<small>Analizado {p.analisis.fecha}</small></div>
          </div>
          {res.map((x) => (
            <div key={x.regla.id} className={`res ${x.estado}`}>
              <div className="row between top"><div><b>{x.regla.texto}</b><div className="t2">Severidad {x.regla.severidad}</div></div><Badge tone={tone[x.estado]}>{label[x.estado]}</Badge></div>
              <div className="cita"><small>{x.fuente}</small>{x.cita}</div>
            </div>
          ))}
        </>
      )}
      {!p.analisis && !corriendo && <Empty icon="≡" title="Sin análisis todavía">El analizador lee bases administrativas, técnicas y anexos, y verifica cada regla citando el párrafo donde la encontró.</Empty>}
    </div>
  );
}

// ---------- Reglas ----------
function Reglas({ reglas, setReglas, notify }) {
  const [txt, setTxt] = useState(""); const [sev, setSev] = useState("media");
  const add = () => { if (!txt.trim()) return; setReglas((r) => [...r, { id: "u" + Date.now(), texto: txt.trim(), severidad: sev, activa: true }]); setTxt(""); notify("Regla agregada"); };
  return (
    <>
      <Header title="Reglas de análisis" sub="Condiciones que el analizador verifica en las bases de cada licitación. Las reglas en lenguaje libre se marcan para revisión manual." />
      <div className="card">
        <div className="row gap addrule">
          <input className="grow" placeholder='Nueva regla, ej: "El contrato no exige boleta en UF"' value={txt} onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} />
          <select value={sev} onChange={(e) => setSev(e.target.value)}><option value="alta">Severidad alta</option><option value="media">Severidad media</option><option value="baja">Severidad baja</option></select>
          <button className="primary" onClick={add}>Agregar</button>
        </div>
      </div>
      <div className="card nopad">
        <table className="tbl">
          <thead><tr><th className="w0">Activa</th><th>Regla</th><th>Tipo</th><th>Severidad</th><th className="w0"></th></tr></thead>
          <tbody>{reglas.map((r) => (
            <tr key={r.id}>
              <td className="w0"><input type="checkbox" checked={r.activa} onChange={() => setReglas((x) => x.map((y) => y.id === r.id ? { ...y, activa: !y.activa } : y))} /></td>
              <td className={r.activa ? "" : "muted"}>{r.texto}</td>
              <td>{r.campo ? <Badge tone="blue">Estructurada</Badge> : <Badge>Lenguaje libre</Badge>}</td>
              <td><Badge tone={r.severidad === "alta" ? "red" : r.severidad === "media" ? "amber" : "gray"}>{r.severidad}</Badge></td>
              <td className="w0"><button className="ghost sm" onClick={() => setReglas((x) => x.filter((y) => y.id !== r.id))}>✕</button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </>
  );
}

// ---------- 4. Seguimiento ----------
function alertasDe(c) {
  const a = [];
  c.hitos.forEach((h) => { if (h.estado === "atrasado") a.push({ tone: "red", txt: `Hito atrasado: ${h.nombre}` }); else if (h.estado === "pendiente" && diasHasta(h.fecha) >= 0 && diasHasta(h.fecha) <= 14) a.push({ tone: "amber", txt: `Hito en ${diasHasta(h.fecha)} días: ${h.nombre}` }); });
  c.garantias.forEach((g) => { const dd = diasHasta(g.vence); if (dd >= 0 && dd <= 30) a.push({ tone: "red", txt: `Garantía de ${g.tipo.toLowerCase()} vence en ${dd} días` }); if (g.estado === "por emitir") a.push({ tone: "amber", txt: "Garantía de fiel cumplimiento por emitir" }); });
  c.obligaciones.forEach((o) => { if (/^\d{4}/.test(o.proxima)) { const dd = diasHasta(o.proxima); if (dd >= 0 && dd <= 3) a.push({ tone: "amber", txt: `${o.texto} — ${dd === 0 ? "hoy" : `en ${dd} día${dd === 1 ? "" : "s"}`}` }); } });
  c.multas.forEach((m) => a.push({ tone: "red", txt: `Posible multa: ${clp(m.monto)}` }));
  return a;
}

function Seguimiento({ contratos, setContratos, notify }) {
  const [activo, setActivo] = useState(contratos[0]?.id);
  const c = contratos.find((x) => x.id === activo) || contratos[0];
  const total = contratos.reduce((a, x) => a + x.monto, 0);
  const pagado = contratos.reduce((a, x) => a + x.pagos.filter((p) => p.estado === "pagado").reduce((s, p) => s + p.monto, 0), 0);
  const porCobrar = contratos.reduce((a, x) => a + x.pagos.filter((p) => p.estado !== "pagado").reduce((s, p) => s + p.monto, 0), 0);
  const todasAlertas = contratos.flatMap((x) => alertasDe(x).map((a) => ({ ...a, id: x.id })));

  const setHito = (i, estado) => setContratos((cs) => cs.map((x) => x.id === c.id ? { ...x, hitos: x.hitos.map((h, j) => j === i ? { ...h, estado } : h) } : x));
  const avance = (x) => Math.round(x.hitos.filter((h) => h.estado === "completado").length / x.hitos.length * 100);
  const tiempo = (x) => { const a = new Date(x.inicio), b = new Date(x.termino); return Math.max(0, Math.min(100, Math.round((HOY - a) / (b - a) * 100))); };
  const htone = { completado: "green", pendiente: "gray", atrasado: "red", "en curso": "blue" };
  const ptone = { pagado: "green", "en revisión": "amber", "por emitir": "gray" };

  return (
    <>
      <Header title="Seguimiento de contratos" sub="Hitos, garantías, estados de pago y obligaciones según lo que indica cada contrato." />
      <div className="stats">
        <div className="stat"><small>Contratos vigentes</small><b>{contratos.length}</b></div>
        <div className="stat"><small>Monto contratado</small><b>{clpCorto(total)}</b></div>
        <div className="stat"><small>Cobrado</small><b>{clpCorto(pagado)}</b></div>
        <div className="stat"><small>Por cobrar</small><b>{clpCorto(porCobrar)}</b></div>
        <div className="stat red"><small>Alertas activas</small><b>{todasAlertas.length}</b></div>
      </div>

      <div className="split">
        <div className="list">
          {contratos.map((x) => {
            const al = alertasDe(x);
            return (
              <button key={x.id} className={`litem ${x.id === c.id ? "on" : ""}`} onClick={() => setActivo(x.id)}>
                <div className="row between"><code className="t2">{x.id}</code>{x.nuevo && <Badge tone="blue">Nuevo</Badge>}</div>
                <div className="t1 sm">{x.nombre}</div>
                <div className="t2">{x.organismo}</div>
                <div className="row between"><span className="small">{avance(x)}% hitos</span>{al.length ? <Badge tone={al.some((a) => a.tone === "red") ? "red" : "amber"}>{al.length} alerta{al.length > 1 ? "s" : ""}</Badge> : <Badge tone="green">Al día</Badge>}</div>
                <div className="mini"><i style={{ width: avance(x) + "%" }} /></div>
              </button>
            );
          })}
        </div>

        <div className="detail">
          <div className="card">
            <div className="t2"><code>{c.id}</code> · {c.organismo}</div>
            <h2>{c.nombre}</h2>
            <div className="grid4">
              <Info k="Monto contrato" v={clp(c.monto)} /><Info k="Inicio" v={fecha(c.inicio)} /><Info k="Término" v={fecha(c.termino)} /><Info k="Contraparte" v={c.contraparte} />
            </div>
            <div className="dualbar">
              <div><small>Avance de hitos</small><div className="barra"><i style={{ width: avance(c) + "%" }} /></div><b>{avance(c)}%</b></div>
              <div><small>Tiempo transcurrido</small><div className="barra t"><i style={{ width: tiempo(c) + "%" }} /></div><b>{tiempo(c)}%</b></div>
            </div>
            {alertasDe(c).length > 0 && <div className="alerts">{alertasDe(c).map((a, i) => <div key={i} className={`al ${a.tone}`}>{a.tone === "red" ? "●" : "○"} {a.txt}</div>)}</div>}
          </div>

          <div className="grid2">
            <div className="card">
              <h4>Hitos contractuales</h4>
              <div className="vtl">
                {c.hitos.map((h, i) => (
                  <div key={i} className={`vh ${h.estado}`}>
                    <span className="dot" />
                    <div className="grow"><b>{h.nombre}</b><small>{fecha(h.fecha)} · {h.estado === "pendiente" ? (diasHasta(h.fecha) < 0 ? "vencido" : `en ${diasHasta(h.fecha)} días`) : h.estado}</small></div>
                    {h.estado !== "completado" ? <button className="ghost sm" onClick={() => { setHito(i, "completado"); notify("Hito completado"); }}>✓</button> : <Badge tone={htone[h.estado]}>✓</Badge>}
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <h4>Estados de pago</h4>
              <table className="tbl mini-t"><tbody>{c.pagos.map((p) => <tr key={p.ep}><td><b>{p.ep}</b></td><td>{fecha(p.fecha)}</td><td className="r mono">{clp(p.monto)}</td><td className="r"><Badge tone={ptone[p.estado]}>{p.estado}</Badge></td></tr>)}</tbody></table>
              <h4>Garantías</h4>
              {c.garantias.length ? c.garantias.map((g) => (
                <div key={g.tipo} className="gar"><div><b>{g.tipo}</b><small>{g.emisor} · {clp(g.monto)}</small></div><div className="r"><small>Vence {fecha(g.vence)}</small><Badge tone={g.estado === "vigente" ? "green" : g.estado === "por vencer" ? "red" : "amber"}>{g.estado}</Badge></div></div>
              )) : <div className="muted small">Este contrato no exige garantías.</div>}
            </div>
          </div>

          <div className="card">
            <h4>Obligaciones del contrato</h4>
            <table className="tbl mini-t"><thead><tr><th>Obligación</th><th>Frecuencia</th><th>Próximo vencimiento</th></tr></thead>
              <tbody>{c.obligaciones.map((o) => <tr key={o.texto}><td>{o.texto}</td><td>{o.frecuencia}</td><td>{/^\d{4}/.test(o.proxima) ? <>{fecha(o.proxima)} <Dias s={o.proxima} /></> : o.proxima}</td></tr>)}</tbody>
            </table>
            {c.multas.length > 0 && <><h4>Multas</h4>{c.multas.map((m) => <div key={m.motivo} className="al red">{m.motivo} — {clp(m.monto)} ({m.estado})</div>)}</>}
          </div>
        </div>
      </div>
    </>
  );
}

// ---------- Empresa ----------
function Empresa() {
  const e = EMPRESA;
  return (
    <>
      <Header title="Datos de la empresa" sub="Información que se usa para autocompletar anexos y calcular la afinidad." />
      <div className="grid2">
        <div className="card"><h4>Empresa</h4>
          {[["Razón social", e.razonSocial], ["RUT", e.rut], ["Giro", e.giro], ["Dirección", `${e.direccion}, ${e.comuna}`], ["Teléfono", e.telefono], ["Correo", e.email], ["ChileProveedores", e.inscripcionChileProveedores], ["Experiencia", `${e.aniosExperiencia} años`]].map(([k, v]) => <div key={k} className="kv"><span>{k}</span><b>{v}</b></div>)}
        </div>
        <div className="card"><h4>Representante legal</h4>
          {[["Nombre", e.representante.nombre], ["RUT", e.representante.rut], ["Cargo", e.representante.cargo], ["Correo", e.representante.email], ["Teléfono", e.representante.telefono]].map(([k, v]) => <div key={k} className="kv"><span>{k}</span><b>{v}</b></div>)}
          <h4>Equipo</h4>{e.equipo.map((m) => <div key={m.nombre} className="kv"><span>{m.rol}</span><b>{m.nombre} · {m.anios} años</b></div>)}
        </div>
      </div>
      <div className="card"><h4>Experiencia acreditable</h4>
        <table className="tbl mini-t"><thead><tr><th>Cliente</th><th>Proyecto</th><th>Año</th><th className="r">Monto</th></tr></thead><tbody>{e.experiencia.map((x) => <tr key={x.proyecto}><td>{x.cliente}</td><td>{x.proyecto}</td><td>{x.anio}</td><td className="r">{clp(x.monto)}</td></tr>)}</tbody></table>
      </div>
    </>
  );
}
