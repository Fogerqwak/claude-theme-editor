// Types for themes.js, for the /skin mod's type check.
export type Preset = { mode: 'dark' | 'light' } & Record<string, unknown>
export const PRESETS: Record<string, Preset>
export function themeJSON(state: Preset & { name: string }): unknown
export function encode(theme: unknown): string
export function decode(code: string): unknown
