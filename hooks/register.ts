import type { Hook, Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { PRESETS, decode as decodeJSON, encode, themeJSON } from '../docs/themes.js'

type Engine = Parameters<Hook<'command.run'>>[0]

// A theme code from the editor page: base64url of this JSON.
type Code = {
  name: string
  mode: 'dark' | 'light'
  anchors: { 'surface-0': string; 'text-primary': string } & Record<string, string>
  roles?: Record<string, string>
  backdrop?: ThemeSetArgs['backdrop']
  style?: ThemeSetArgs['style']
}

const EDITOR = 'https://fogerqwak.github.io/claude-theme-editor/'
const NAMES = Object.keys(PRESETS)
const USAGE = `Ready themes: ${NAMES.map(n => n.toLowerCase()).join(', ')}, as /skin night. Make your own at ${EDITOR} and paste its line: /skin <code>. /skin off turns it off.`

function decode(code: string): Code {
  const t = decodeJSON(code) as Code
  if (t === null || typeof t !== 'object') throw new Error('not a theme')
  if (t.mode !== 'dark' && t.mode !== 'light') throw new Error('mode must be dark or light')
  if (typeof t.anchors !== 'object' || t.anchors === null) throw new Error('no colors')
  t.name = String(t.name ?? 'Custom').slice(0, 40)
  return t
}

// Builds and sets the theme; answers with what went wrong, or undefined when it is set.
async function apply($: Engine, code: string): Promise<string | undefined> {
  let t: Code
  let colors
  try {
    t = decode(code)
    const made = makeColors({ label: t.name, only: t.mode, roles: t.roles, [t.mode]: { gray: { anchors: t.anchors } } })
    const unpainted = made.problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) return unpainted
    colors = made.theme
  } catch (error) {
    return `This code is not a theme (${String(error)}).`
  }

  const args: ThemeSetArgs = { colors, backdrop: t.backdrop, style: t.style }
  let set
  try {
    set = await $.theme.set(args)
  } catch (error) {
    // An older app that does not take `style`: set the rest.
    $.ui.log(String(error))
    try {
      set = await $.theme.set({ colors, backdrop: t.backdrop })
    } catch (again) {
      return String(again)
    }
  }
  if (!set.isDrawn) $.ui.status(set.reason)
  return undefined
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'skin', description: `Theme: ${Object.keys(PRESETS).map(n => n.toLowerCase()).join(', ')}, a code from the theme editor, or off` })
    const saved = await $.store.get('code')
    if (typeof saved === 'string') await apply($, saved)
    return next(e)
  })

  on('command.run', { command: 'skin' }, async ($, e) => {
    const arg = e.args.trim()
    if (arg === '') return { text: USAGE }
    if (arg.toLowerCase() === 'off') {
      await $.store.delete('code')
      await $.theme.clear()
      return { text: 'Skin off.' }
    }
    const name = NAMES.find(n => n.toLowerCase() === arg.toLowerCase())
    const preset = name === undefined ? undefined : PRESETS[name]
    const code = name !== undefined && preset !== undefined ? encode(themeJSON({ name, ...preset })) : arg
    const failed = await apply($, code)
    if (failed !== undefined) return { text: `${failed}\n${USAGE}` }
    await $.store.set('code', code)
    return { text: `Skin: ${decode(code).name}.` }
  })
}
