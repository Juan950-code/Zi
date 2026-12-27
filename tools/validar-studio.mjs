// Verifica el formato limitado de los perfiles ZS.1 sin dependencias externas.
import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8').replace(/\r\n/g, '\n').trim();
const roles = 'director arquitecto gameplay world artist interface balance performance tester archivista'.split(' ');
const dir = '.codex/agents/';
assert.deepEqual(readdirSync(new URL(dir, root)).filter(x => x.endsWith('.toml')).sort(), roles.map(x => x+'.toml').sort());
for (const role of roles) {
  const data = read(dir + role + '.toml');
  const fields = /^name = "([a-z]+)"\ndescription = "([^"\\\n]+)"\ndeveloper_instructions = """\n([^"\\]+)\n"""$/.exec(data);
  assert.ok(fields && fields[1] === role && fields[3].includes('AGENTS.md'), role);
  assert.ok(read('docs/ZIRION_STUDIO.md').includes('../'+dir+role+'.toml'), role);
}
assert.equal(read('.codex/config.toml'), '[agents]\nmax_concurrent_threads_per_session = 3');
for (const doc of ['AGENTS','docs/ROADMAP','docs/CHANGELOG','docs/DECISIONES','docs/ERRORES','docs/ARQUITECTURA','docs/BALANCE']) {
  assert.ok(read(doc+'.md').startsWith('# '), doc);
}
console.log('ZS.1 OK · 10 perfiles, configuración y documentación. Comprueba la activación en Codex.');
