import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const base = dirname(fileURLToPath(import.meta.url))
const home = process.env.CODEX_HOME || join(homedir(), '.codex')
const check = process.argv.includes('--check')
const read = p => existsSync(p) ? readFileSync(p, 'utf8') : ''
const target = join(home, 'AGENTS.md')
const start = '<!-- lets-cook:documentator -->'
const end = '<!-- /lets-cook:documentator -->'
const old = read(target)
const block = [start, read(join(base,'instructions/documentator.md')).trim(), '',
  read(join(base,'instructions/committer.md')).trim(), end].join('\n')
const a = old.indexOf(start), b = old.indexOf(end)
if ((a < 0) !== (b < 0) || b < a || old.lastIndexOf(start) !== a || old.lastIndexOf(end) !== b)
  throw Error('Revisar marcadores en ' + target)
const next = a < 0 ? old + (old ? '\n\n' : '') + block + '\n' : old.slice(0,a) + block + old.slice(b + end.length)
const changes = []
function sync(rel) {
  for (const entry of readdirSync(join(base,rel), {withFileTypes:true})) {
    const path = join(rel,entry.name)
    if (entry.isDirectory()) { sync(path); continue }
    const dest = join(home,path)
    const content = read(join(base,path))
    if (content !== read(dest)) changes.push([dest,content])
  }
}
sync('skills/documentator')
sync('skills/committer')
if (next !== old) changes.push([target,next])
if (check && changes.length) throw Error('Sin sincronizar: ' + changes.map(([p]) => p).join(', '))
for (const [path,content] of changes) {
  mkdirSync(dirname(path), {recursive:true})
  writeFileSync(path,content)
}
console.log(home, '· archivos actualizados:', changes.length)
