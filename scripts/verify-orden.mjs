// Orden de la lista de leads contra el CRM local (http://localhost:3001) con la base de PRUEBA.
// Los leads de un mismo día deben salir en el orden en que se agregaron (o al revés), y ese orden NO debe cambiar al
// asignarles asesor o editarlos (antes, al editar un lead se movía de lugar). Contraseña de las cuentas de prueba: ChangeMe123!.
const BASE = "http://localhost:3001";
class C {
  jar = new Map();
  absorb(res) { for (const c of res.headers.getSetCookie?.() ?? []) { const [p] = c.split(";"); const i = p.indexOf("="); const n = p.slice(0, i), v = p.slice(i + 1); if (!v || /Max-Age=0/i.test(c)) this.jar.delete(n); else this.jar.set(n, v); } }
  cookie() { return [...this.jar].map(([k, v]) => `${k}=${v}`).join("; "); }
  async raw(path, o = {}) { const r = await fetch(BASE + path, { redirect: "manual", ...o, headers: { ...(o.headers ?? {}), cookie: this.cookie() } }); this.absorb(r); return r; }
  async json(path, o) { const r = await this.raw(path, o); let b = null; try { b = await r.json(); } catch {} return { status: r.status, body: b }; }
  send(path, method, data) { return this.json(path, { method, headers: { "Content-Type": "application/json" }, body: data === undefined ? undefined : JSON.stringify(data) }); }
  async login(u, pw = "ChangeMe123!") { const c = await this.raw("/api/auth/csrf"); const { csrfToken } = await c.json(); await this.raw("/api/auth/callback/credentials", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ csrfToken, username: u, password: pw, json: "true" }) }); return [...this.jar.keys()].some((k) => /session-token/.test(k)); }
}
let fails = 0;
const ok = (c, m) => { console.log(c ? "OK   " : "FALLA", m); if (!c) fails++; };
const login = async (u) => { const c = new C(); if (!(await c.login(u))) throw new Error("sin acceso: " + u); return c; };

const coord = await login("coord");
const gHac = await login("gerente.haciendas");

const tag = Date.now().toString().slice(-6);
let tel = 4100000000 + Number(tag) * 10;
const hoy = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Mexico_City" }); // YYYY-MM-DD
const ids = [];
const N = 60; // un día real trae ~40 leads con la misma fecha: con pocos no se nota el desorden
for (let i = 1; i <= N; i++) {
  const r = await coord.send("/api/leads", "POST", { nombre: `PRUEBA orden ${tag} #${i}`, telefono: String(tel++), sucursal: "HACIENDAS", fuente: "FACEBOOK", interes: "prueba" });
  if (r.status !== 201 && r.status !== 200) { console.log("No se pudo crear el lead de prueba", r.status, JSON.stringify(r.body)); process.exit(1); }
  ids.push(r.body.lead.id);
}
const mios = (leads) => leads.filter((l) => l.nombre.startsWith(`PRUEBA orden ${tag}`)).map((l) => Number(l.nombre.split("#")[1]));
const lista = async (cli, orden) => (await cli.json(`/api/leads?sucursal=HACIENDAS&desde=${hoy}&hasta=${hoy}&orden=${orden}`)).body.leads;
const desc = Array.from({ length: N }, (_, i) => N - i), asc = Array.from({ length: N }, (_, i) => i + 1);
const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

ok(igual(mios(await lista(coord, "desc")), desc), "más reciente primero: salen del último al primero agregado");
ok(igual(mios(await lista(coord, "asc")), asc), "más antigua primero: salen del primero al último agregado");

// Editar / asignar leads (en desorden) no los cambia de lugar
for (const n of [1, 4, 2, 30, 31, 59, 15, 8, 40]) {
  const r = await gHac.send(`/api/leads/${ids[n - 1]}`, "PATCH", { asesor: "Saray Salgado", notas: "editado" });
  if (r.status !== 200) ok(false, `el gerente edita el lead #${n} (HTTP ${r.status})`);
}
ok(igual(mios(await lista(coord, "desc")), desc), "tras asignar y editar algunos, más reciente primero sigue igual");
ok(igual(mios(await lista(gHac, "desc")), desc), "el gerente de la sucursal ve el mismo orden");
ok(igual(mios(await lista(coord, "asc")), asc), "tras asignar y editar algunos, más antigua primero sigue igual");
for (let k = 0; k < 3; k++) ok(igual(mios(await lista(coord, "desc")), desc), `consultas repetidas dan siempre el mismo orden (${k + 1})`);

// También con la búsqueda
const busq = (await coord.json(`/api/leads?q=${encodeURIComponent("PRUEBA orden " + tag)}&orden=desc`)).body.leads;
ok(igual(mios(busq), desc), "la búsqueda mantiene el mismo orden");

for (const id of ids) await coord.send(`/api/leads/${id}`, "DELETE");
ok(mios(await lista(coord, "desc")).length === 0, "leads de prueba borrados");
console.log(fails === 0 ? "\nTODO BIEN" : `\n${fails} FALLA(S)`);
process.exit(fails === 0 ? 0 : 1);
