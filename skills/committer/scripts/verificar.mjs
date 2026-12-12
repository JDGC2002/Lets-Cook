import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

const git = (...args) => execFileSync('git', args, {encoding:'utf8'}).trimEnd()
const assistant = /codex|chatgpt|copilot|claude|openai|gemini|cursor[/-]|generated.by|co-authored-by|signed-off-by/i
const identity = 'JDGC2002 <78421197+JDGC2002@users.noreply.github.com>'
export function verify(branch, ref, raw) {
  if (!branch || assistant.test(branch)) throw Error('Revisar rama: ' + branch)
  const split = raw.indexOf('\n\n')
  const headers = raw.slice(0,split).split('\n')
  const subject = raw.slice(split+2)
  for (const role of ['author','committer']) {
    const lines = headers.filter(line => line.startsWith(role+' '))
    if (lines.length !== 1 || lines[0].replace(/ \d+ [+-]\d{4}$/, '') !== role+' '+identity)
      throw Error(ref+' — revisar '+role)
  }
  if (headers.some(line => /^gpgsig(?:-sha256)? /.test(line))) throw Error(ref+' — firma')
  if (!/^(feat|fix|docs|test|refactor|perf|style|build|ci|chore|revert)(\([\w./-]+\))?!?: \S[^\r\n]*$/u.test(subject)
      || assistant.test(subject) || subject.endsWith('.') || [...subject].length > 72 || /\p{Extended_Pictographic}/u.test(subject))
    throw Error(ref+' — revisar mensaje')
  return subject
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const branch = git('branch','--show-current')
  const commits = process.argv.slice(2)
  if (!commits.length) commits.push('HEAD')
  for (const ref of commits) {
    if (ref !== 'HEAD' && !/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/i.test(ref)) throw Error('Hash inválido')
    console.log(branch, ref, verify(branch, ref, git('cat-file','commit',ref)))
  }
}
