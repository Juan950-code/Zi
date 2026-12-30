// Verifica el formato limitado de los perfiles ZS.2.3.1 sin dependencias externas.
import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8').replace(/\r\n/g, '\n').trim();
const roles = 'director arquitecto gameplay world artist interface balance performance tester archivista pixel_artist animator technical_artist visual_qa'.split(' ');
const dir = '.codex/agents/';
assert.deepEqual(readdirSync(new URL(dir, root)).filter(x => x.endsWith('.toml')).sort(), roles.map(x => x+'.toml').sort());
for (const role of roles) {
  const data = read(dir + role + '.toml');
  const fields = /^name = "([a-z]+(?:_[a-z]+)*)"\ndescription = "([^"\\\n]+)"\ndeveloper_instructions = """\n([^"\\]+)\n"""$/.exec(data);
  assert.ok(fields && fields[1] === role && fields[3].includes('AGENTS.md'), role);
  assert.ok(read('docs/ZIRION_STUDIO.md').includes('../'+dir+role+'.toml'), role);
}
const config=['[agents]','max_concurrent_threads_per_session = 3'];
for(const name of [...roles].sort()){
 const description=read(dir+name+'.toml').split('\n')[1];
 config.push('', '[agents.'+name+']',description,'config_file = "agents/'+name+'.toml"')
}
assert.equal(read('.codex/config.toml'),config.join('\n'));
for (const doc of ['AGENTS','docs/ROADMAP','docs/CHANGELOG','docs/DECISIONES','docs/ERRORES','docs/ARQUITECTURA','docs/BALANCE','docs/PREPUBLICACION','docs/ZIRION_STUDIO','docs/ARTE_PIXEL']) {
  assert.ok(read(doc+'.md').startsWith('# '), doc);
}
for(const role of ['pixel_artist','animator','technical_artist','visual_qa']){
 const instructions=read(dir+role+'.toml');
 assert.ok(instructions.includes('docs/ARTE_PIXEL.md')&&instructions.includes('128 × 128'), role);
}
assert.ok(read('AGENTS.md').includes('docs/ARTE_PIXEL.md'));
assert.ok(read('docs/ARTE_PIXEL.md').includes('128 × 128'));
console.log(`ZS.2.3.1 OK · ${roles.length} perfiles, configuración y documentación. Comprueba la activación en Codex.`);
