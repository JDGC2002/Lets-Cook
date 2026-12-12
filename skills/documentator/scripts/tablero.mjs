import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = 'docs/humano/bitacora'
const lanes = ['Ideas futuras', 'Por hacer', 'Pendientes IA', 'Pendientes de mí',
  'Pendientes externos', 'En progreso', 'En progreso IA', 'Hecho']
const marker = '<!doctype html>\n<!-- Documentator: editar tareas/ y regenerar -->'
const read = path => readFileSync(path, 'utf8').replaceAll('\r\n', '\n')
const check = process.argv.includes('--check')
const events = []
const cards = readdirSync(join(root, 'tareas')).filter(f => f.endsWith('.md')).sort().map(file => {
  const body = read(join(root, 'tareas', file))
  const id = file.slice(0, -3)
  function requireField(ok, label) {
    if (!ok) throw Error(file + ' — revisar ' + label)
  }
  requireField(/^[A-Z]{2,10}-\d{3,}$/.test(id) && body.startsWith('# ' + id + ' '), 'ID')
  const title = body.split('\n')[0].slice(id.length + 3).trim()
  requireField(title, 'título')
  const field = name => {
    const lines = body.split('\n').filter(l => l.startsWith(name + ': '))
    requireField(lines.length === 1 && lines[0].split(': ').slice(1).join('').trim(), name)
    return lines[0].slice(name.length + 2).trim()
  }
  const priority = field('Prioridad')
  requireField(/^P[0-3]$/.test(priority), 'prioridad')
  const parts = body.split(/^## (Objetivo|Aceptación|Evidencia|Diario) *$/m)
  requireField(parts.length === 9 && [1,3,5,7].map(i => parts[i]).join() === 'Objetivo,Aceptación,Evidencia,Diario'
    && [2,4,6,8].every(i => parts[i].trim()), 'secciones')
  const criteria = parts[4].trim().split('\n').filter(Boolean)
  requireField(criteria.every(l => /^- \[[ xX]\] \S/.test(l)), 'criterios')
  let lane, last = ''
  for (const line of parts[8].trim().split('\n').filter(Boolean)) {
    const [,date,actor,state,detail] = line.match(/^- (\d{4}-\d\d-\d\d) \| ([^|]+) \| ([^|]+) \| ([^|]+)$/) || []
    requireField(lanes.includes(state) && actor.trim() && detail.trim() && date >= last
      && !isNaN(Date.parse(date)) && new Date(date).toISOString().startsWith(date), line)
    last = date
    lane = state
    events.unshift({id,date,actor,state,detail})
  }
  if (lane === 'Hecho') requireField(!criteria.some(c => c.startsWith('- [ ]')), 'aceptación pendiente')
  const next = field('Siguiente')
  return {id,title,lane,priority,owner:field('Responsable'),next,last,
    goal:parts[2].trim(),criteria,evidence:parts[6].trim()}
})
cards.sort((a,b) => a.priority.localeCompare(b.priority) || a.id.localeCompare(b.id, 'en', {numeric:true}))
events.sort((a,b) => b.date.localeCompare(a.date))
const project = (existsSync('README.md') && read('README.md').match(/^# (.+)$/m)?.[1]?.trim()) || cards[0]?.id.split('-')[0] || 'Proyecto'
const data = JSON.stringify({project,lanes,cards,events},null,2).replaceAll('<','\\u003c')
const template = read(new URL('./bitacora.html',import.meta.url))
const html = template.replace('/*DATA*/', () => data)
const path = join(root,'index.html')
const old = existsSync(path) ? read(path) : ''
if (old !== html) {
  if (check || (old && !old.startsWith(marker))) throw Error('Revisar antes de generar: ' + path)
  writeFileSync(path,html)
}
console.log(cards.length + ' fichas, ' + events.length + ' eventos, ' + Number(old !== html) + ' archivos actualizados.')
