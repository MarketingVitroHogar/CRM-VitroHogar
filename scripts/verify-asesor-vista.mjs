// Vista del asesor: orden de Inicio (leads sin atender y seguimientos de hoy, del más reciente al más viejo) y Reportes
// (tarjetas = solo sus resultados; desempeño por asesor, leads y ventas por día, embudo y canales = toda su sucursal).
// Contra el CRM local (http://localhost:3001) con la base de PRUEBA. Cuentas: coord, gerente.juan_pablo y el asesor 9101
// (Oscar Fernando Jara Sandoval, Juan Pablo); contraseña ChangeMe123!.
const BASE = "http://localhost:3001";
class C {
  jar = new Map();
  absorb(res) { for (const c of res.headers.getSetCookie?.() ?? []) { const [p] = c.split(";"); const i = p.indexOf("="); const n = p.slice(0, i), v = p.slice(i + 1); if (!v || /Max-Age=0/i.test(c)) this.jar.delete(n); else this.jar.set(n, v); } }
  cookie() { return [...this.jar].map(([k, v]) => `${k}=${v}`).join("; "); }
  async raw(path, o = {}) { const r = await fetch(BASE + path, { redirect: "manual", ...o, headers: { ...(o.headers ?? {}), cookie: this.cookie() } }); this.absorb(r); return r; }
  async json(path, o) { const r = await this.raw(path, o); let b = null; try { b = await r.json(); } catch {} return { status: r.status, body: b }; }
  send(path, method, data) { return this.json(path, { method, headers: { "Content-Type": "application/json" }, body: data === undefined ? undefined : JSON.stringify(data) }); }
  async html(path) { const r = await this.raw(path); return await r.text(); }
  async login(u, pw = "ChangeMe123!") { const c = await this.raw("/api/auth/csrf"); const { csrfToken } = await c.json(); await this.raw("/api/auth/callback/credentials", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ csrfToken, username: u, password: pw, json: "true" }) }); return [...this.jar.keys()].some((k) => /session-token/.test(k)); }
}
let fails = 0;
const ok = (c, m) => { console.log(c ? "OK   " : "FALLA", m); if (!c) fails++; };
const login = async (u) => { const c = new C(); if (!(await c.login(u))) throw new Error("sin acceso: " + u); return c; };

const coord = await login("coord");
const gJp = await login("gerente.juan_pablo");
const oscar = await login("9101");

const tag = Date.now().toString().slice(-5);
let tel = 4200000000 + Number(tag) * 10;
const MX = (d) => d.toLocaleDateString("sv-SE", { timeZone: "America/Mexico_City" });
const hoyD = new Date();
const dia = (menos) => MX(new Date(hoyD.getTime() - menos * 86_400_000));
const ids = [];
const nuevoLead = async (nombre, asesor, extra = {}) => {
  const r = await coord.send("/api/leads", "POST", { nombre, telefono: String(tel++), sucursal: "JUAN_PABLO", fuente: "FACEBOOK", interes: "prueba" });
  if (r.status !== 201 && r.status !== 200) { console.log("No se pudo crear", r.status, JSON.stringify(r.body)); process.exit(1); }
  const id = r.body.lead.id; ids.push(id);
  const p = await gJp.send(`/api/leads/${id}`, "PATCH", { asesor, ...extra });
  if (p.status !== 200) { console.log("No se pudo asignar", p.status, JSON.stringify(p.body)); process.exit(1); }
  return id;
};
const OSCAR = "Oscar Fernando Jara Sandoval", MARIO = "Mario Rafael Butron Muñoz";
const posiciones = (html, nombres) => nombres.map((n) => html.indexOf(n));
const enOrden = (pos) => pos.every((p) => p >= 0) && pos.every((p, i) => i === 0 || pos[i - 1] < p);

// ---- Datos: 4 leads nuevos de Oscar (creados en orden A1..A4), 3 seguimientos suyos y 2 leads de su compañero Mario ----
const A = [1, 2, 3, 4].map((i) => `PRUEBA vista ${tag} nuevo${i}`);
for (const n of A) await nuevoLead(n, OSCAR);
const S = { hoy: `PRUEBA vista ${tag} seg-hoy`, ayer: `PRUEBA vista ${tag} seg-ayer`, hace3: `PRUEBA vista ${tag} seg-hace3` };
await nuevoLead(S.hace3, OSCAR, { estado: "CONTACTADO", proximoSeguimiento: dia(3) });
await nuevoLead(S.hoy, OSCAR, { estado: "CONTACTADO", proximoSeguimiento: dia(0) });
await nuevoLead(S.ayer, OSCAR, { estado: "CONTACTADO", proximoSeguimiento: dia(1) });
await nuevoLead(`PRUEBA vista ${tag} mario1`, MARIO);
await nuevoLead(`PRUEBA vista ${tag} mario2`, MARIO);

// ---- Inicio del asesor: del más reciente al más viejo ----
let h = await oscar.html("/inicio");
ok(enOrden(posiciones(h, [A[3], A[2], A[1], A[0]])), "Inicio del asesor · leads sin atender: el último agregado aparece primero (nuevo4, nuevo3, nuevo2, nuevo1)");
ok(enOrden(posiciones(h, [S.hoy, S.ayer, S.hace3])), "Inicio del asesor · seguimientos: primero el de hoy, luego ayer, luego hace 3 días");
ok(!h.includes("mario1"), "el asesor no ve los leads de su compañero");

// ---- Coordinación y gerente conservan el orden de antes (los más viejos / vencidos primero) ----
h = await gJp.html("/inicio");
const pg = posiciones(h, [A[0], A[1], A[2], A[3]]);
ok(pg.filter((p) => p >= 0).length < 2 || enOrden(pg.filter((p) => p >= 0)), "Inicio del gerente · sin atender: sigue con los más viejos primero");
const ps = posiciones(h, [S.hace3, S.ayer, S.hoy]).filter((p) => p >= 0);
ok(ps.length < 2 || enOrden(ps), "Inicio del gerente · seguimientos: siguen con lo más vencido primero");

// ---- Reportes del asesor ----
const desde = dia(0).slice(0, 8) + "01", hasta = dia(0);
const rQ = `/api/reports?from=${desde}&to=${hasta}`;
const rO = (await oscar.json(rQ)).body, rG = (await gJp.json(rQ)).body;
const susLeads = (await oscar.json(`/api/leads?desde=${desde}&hasta=${hasta}`)).body.leads;
const todosJp = (await gJp.json(`/api/leads?desde=${desde}&hasta=${hasta}`)).body.leads;
ok(rO.metricasPropias === true && rG.metricasPropias === false, "el asesor recibe sus tarjetas como propias; el gerente, las de la sucursal");
ok(rO.metrics.totalLeads === susLeads.length && susLeads.length >= 7, `tarjetas del asesor: ${rO.metrics.totalLeads} leads = solo los suyos (${susLeads.length})`);
ok(rG.metrics.totalLeads === todosJp.length && todosJp.length >= susLeads.length + 2, `tarjetas del gerente: ${rG.metrics.totalLeads} leads = toda la sucursal`);
ok(rO.metrics.totalLeads < rG.metrics.totalLeads, "los números del asesor son menores que los de la sucursal (no incluyen a su compañero)");
ok(rO.comparativo && rO.comparativo.metrics.totalLeads <= rG.comparativo.metrics.totalLeads, "la comparación con el periodo anterior también es la suya");
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
ok(igual(rO.tendencia, rG.tendencia), "leads y ventas por día: los de toda la sucursal (igual que el gerente)");
ok(igual(rO.embudo, rG.embudo), "embudo: el de toda la sucursal");
ok(igual(rO.porCanal, rG.porCanal), "leads por canal: los de toda la sucursal");
ok(igual(rO.porAsesor, rG.porAsesor), "desempeño por asesor: la tabla de toda la sucursal");
const nombres = rO.porAsesor.map((a) => a.asesor);
ok(nombres.includes(OSCAR) && nombres.includes(MARIO), "la tabla incluye al asesor y a su compañero");
ok(rO.porAsesor.every((a) => a.sucursal === "JUAN_PABLO") && rO.porSucursal.length === 0, "y solo de su sucursal (sin la comparación entre sucursales)");

// ---- Pantalla de Reportes abre ----
const pag = await oscar.raw("/reports");
ok(pag.status === 200, `la pantalla de Reportes abre para el asesor (HTTP ${pag.status})`);

for (const id of ids) await coord.send(`/api/leads/${id}`, "DELETE");
console.log(fails === 0 ? "\nTODO BIEN" : `\n${fails} FALLA(S)`);
process.exit(fails === 0 ? 0 : 1);
