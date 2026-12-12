import test from 'node:test'
import { verify } from '../skills/committer/scripts/verificar.mjs'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync, existsSync, readdirSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { tmpdir } from 'node:os'

test('verifica identidad, rama, mensaje y firma', () => {
  const who = 'JDGC2002 <78421197+JDGC2002@users.noreply.github.com> 1234567890 -0500'
  const raw = 'author '+who+'\ncommitter '+who+'\n\nfix: evita duplicados'
  const check = (text, branch='main') => verify(branch,'HEAD',text)
  assert.equal(check(raw),'fix: evita duplicados')
  assert.throws(() => check(raw,'codex/test'), /rama/)
  assert.throws(() => check(raw+'\n\nCo-authored-by: Test'), /mensaje/)
  assert.throws(() => check(raw.replace('committer J','committer X')), /committer/)
  assert.throws(() => check(raw.replace('author J','author X')), /author/)
  assert.throws(() => check('gpgsig test\n'+raw), /firma/)
  assert.throws(() => check(raw.replace('fix: ','')), /mensaje/)
})

function setup(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'lets-cook-'))
  t.after(() => rmSync(cwd, {recursive:true, force:true}))
  const run = (file,...args) => spawnSync(process.execPath,[resolve(file),...args], {
    cwd, env:{...process.env,CODEX_HOME:cwd}, encoding:'utf8'
  })
  return {cwd,run}
}

test('conserva instrucciones y detecta cambios pendientes', t => {
  const {cwd,run} = setup(t)
  const path = join(cwd,'AGENTS.md')
  writeFileSync(path,'Regla previa')
  assert.equal(run('install.mjs','--check').status,1)
  assert.equal(readFileSync(path,'utf8'),'Regla previa')
  assert.equal(run('install.mjs').status,0)
  const first = readFileSync(path,'utf8')
  assert.ok(first.startsWith('Regla previa') && first.includes('$documentator'))
  assert.ok(first.includes('$committer') && existsSync(join(cwd,'skills/committer/scripts/verificar.mjs')))
  assert.equal(run('install.mjs').status,0)
  assert.equal(readFileSync(path,'utf8'),first)
  assert.equal(run('install.mjs','--check').status,0)
  writeFileSync(path,first.split('<!-- /lets-cook')[0])
  assert.equal(run('install.mjs').status,1)
})

test('mover una ficha preserva eventos y exige aceptación', t => {
  const {cwd,run} = setup(t)
  const root = join(cwd,'docs/humano/bitacora')
  const file = join(root,'tareas/APP-001.md')
  mkdirSync(dirname(file),{recursive:true})
  const board = 'skills/documentator/scripts/tablero.mjs'
  let task = readFileSync('skills/documentator/references/bitacora.md','utf8').split('```md\n')[1].split('```')[0]
  writeFileSync(file,task)
  assert.equal(run(board).status,0)
  assert.match(readFileSync(join(root,'README.md'),'utf8'),/En progreso IA \(1\)/)
  task += '- 2026-12-13 | IA | Hecho | Pruebas correctas.\n'
  writeFileSync(file,task)
  assert.match(run(board).stderr,/aceptación pendiente/)
  writeFileSync(file,task.replace('[ ]','[x]'))
  assert.equal(run(board,'--check').status,1)
  assert.equal(run(board).status,0)
  assert.equal(run(board,'--check').status,0)
  assert.match(readFileSync(join(root,'README.md'),'utf8'),/Hecho \(1\)/)
  assert.equal(readFileSync(join(root,'diario.md'),'utf8').match(/APP-001\]/g).length,3)
})

test('enlaces e imágenes locales', () => {
  for (const path of readdirSync('.',{recursive:true}).filter(p => p.endsWith('.md') && !p.startsWith('.git'))) {
    for (const [,link] of readFileSync(path,'utf8').matchAll(/\]\(([^)]+)\)/g)) {
      if (!/^(https?:|#|mailto:)/.test(link))
        assert.ok(existsSync(resolve(dirname(path),link.split('#')[0])), path + ' → ' + link)
    }
  }
})
