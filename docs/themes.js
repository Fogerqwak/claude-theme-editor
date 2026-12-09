// Shared by the editor page and the /skin mod.

const g = (s0, s1, s2, s3, tp, ts, tm) => ({ 'surface-0': s0, 'surface-1': s1, 'surface-2': s2, 'surface-3': s3, 'text-primary': tp, 'text-secondary': ts, 'text-muted': tm })
const r = (accent, danger, success, warning, pro) => ({ accent, danger, success, warning, pro })
const msg = { font: 'sans', bubbles: 'plain', radius: 16, border: '0' }

export const PRESETS = {
  Night: { mode: 'dark', anchors: g('#070b16', '#0c1222', '#111829', '#151d31', '#eef3ff', '#c3cde6', '#97a3c2'), roles: r('#7aa2ff', '#ff6b81', '#7be495', '#f5c25b', '#b49bff'),
    bg: { kind: 'linear', a: '#03050b', b: '#0f1a33', angle: 180 }, ...msg },
  Aero: { mode: 'light', anchors: g('#e4f1fa', '#eef7fd', '#f7fbfe', '#f7fbfe', '#0d2233', '#2c4a60', '#4a6578'), roles: r('#0a84c6', '#c8323f', '#2f8f4e', '#b06d00', '#6a4fc2'),
    bg: { kind: 'linear', a: '#8cc9f2', b: '#eaf7ff', angle: 180 }, ...msg, bubbles: 'card', radius: 18 },
  Matrix: { mode: 'dark', anchors: g('#020805', '#04100a', '#06160d', '#081a10', '#d9ffe4', '#9ef0b8', '#6fc890'), roles: r('#39ff7a', '#ff5f56', '#7dff9e', '#e6d35a', '#5ee6c8'),
    bg: { kind: 'radial', a: '#06200f', b: '#010603', angle: 180 }, ...msg, font: 'mono', radius: 4 },
  DirectHeader: { mode: 'dark', anchors: g('#060a13', '#0a1020', '#0c1322', '#131b2c', '#f3f6fb', '#aeb8c9', '#8b95a8'), roles: r('#6699d1', '#ff5a5a', '#34d399', '#eab308', '#9cc3ff'),
    bg: { kind: 'color', a: '#060a13', b: '#060a13', angle: 180 }, ...msg, radius: 10 },
  Glass: { mode: 'dark', anchors: g('#0b0b10', '#141419', '#1c1c22', '#212128', '#f5f5f7', '#c7c7cc', '#9a9aa2'), roles: r('#0a84ff', '#ff453a', '#30d158', '#ff9f0a', '#bf5af2'),
    bg: { kind: 'linear', a: '#1c1c24', b: '#060609', angle: 160 }, ...msg, bubbles: 'card', radius: 18, border: '1' },
  Paper: { mode: 'light', anchors: g('#efe6d3', '#f4ecdc', '#faf5e9', '#faf5e9', '#2a241d', '#544a3d', '#6a5f50'), roles: r('#2f5d8c', '#b3392f', '#4e7d3a', '#a86f14', '#6d4f94'),
    bg: { kind: 'none', a: '#efe6d3', b: '#e4d7bd', angle: 180 }, ...msg, font: 'serif', radius: 6 },
  Mono: { mode: 'dark', anchors: g('#0a0a0a', '#111111', '#171717', '#1c1c1c', '#ededed', '#a1a1a1', '#8f8f8f'), roles: r('#52a8ff', '#ff6166', '#62c073', '#f5b047', '#bf7af0'),
    bg: { kind: 'color', a: '#000000', b: '#000000', angle: 180 }, ...msg, radius: 8, border: '1' },
  Fjord: { mode: 'dark', anchors: g('#1b2029', '#20262f', '#252c37', '#2a323e', '#e5e9f0', '#c0c7d3', '#9ca6b6'), roles: r('#88b4d8', '#d9737e', '#a3c48c', '#e3c07e', '#b493c2'),
    bg: { kind: 'linear', a: '#232a35', b: '#161a21', angle: 180 }, ...msg, radius: 12 },
  Espresso: { mode: 'dark', anchors: g('#14100d', '#1b1612', '#211b16', '#27201a', '#f2e8dc', '#cdbfae', '#ab9c8d'), roles: r('#d9a066', '#e0675a', '#9cbf7a', '#e6b450', '#c49ad0'),
    bg: { kind: 'radial', a: '#2a1f17', b: '#0f0c0a', angle: 180 }, ...msg, font: 'serif', radius: 12 },
  Forest: { mode: 'dark', anchors: g('#0b130f', '#101a14', '#142019', '#18261e', '#e6f0e8', '#bccdc0', '#96ab9b'), roles: r('#5fc9a0', '#ef6f6c', '#9bd67a', '#e3b35c', '#a3b8f0'),
    bg: { kind: 'linear', a: '#132119', b: '#070d0a', angle: 180 }, ...msg },
  Plum: { mode: 'dark', anchors: g('#130e17', '#1a1320', '#201828', '#261d2f', '#f1eaf5', '#cdbfd6', '#a899b3'), roles: r('#c39bff', '#ff6f91', '#7ed6a5', '#f0c060', '#ff9bd2'),
    bg: { kind: 'radial', a: '#2a1a35', b: '#0d0910', angle: 180 }, ...msg, bubbles: 'card', radius: 18 },
  Ocean: { mode: 'dark', anchors: g('#071318', '#0b1a21', '#0f2029', '#132630', '#e4f2f5', '#b6ccd2', '#91aab1'), roles: r('#4fc3d9', '#ff6b6b', '#5fd39a', '#f2c14e', '#9d9bff'),
    bg: { kind: 'linear', a: '#0d2a33', b: '#050d11', angle: 200 }, ...msg },
  Mist: { mode: 'light', anchors: g('#eef0f3', '#f4f5f7', '#fafbfc', '#fafbfc', '#16181d', '#3f4550', '#5b6270'), roles: r('#3b5bdb', '#c92a2a', '#2b8a3e', '#b35c00', '#7048e8'),
    bg: { kind: 'none', a: '#eef0f3', b: '#e2e5ea', angle: 180 }, ...msg, bubbles: 'card', radius: 12, border: '1' },
  Sand: { mode: 'light', anchors: g('#ece4d8', '#f2ebe1', '#f8f4ee', '#f8f4ee', '#2b2620', '#544b40', '#675d51'), roles: r('#b5562d', '#b3261e', '#4f7a3a', '#9a6a00', '#7a4f8f'),
    bg: { kind: 'linear', a: '#f3ece2', b: '#e2d6c4', angle: 180 }, ...msg, radius: 14 },
}

// The theme code: base64url of this JSON. The editor page writes it, the /skin mod reads it.
export function themeJSON(s) {
  const a = s.anchors
  const out = { name: s.name || 'Custom', mode: s.mode, anchors: a, roles: s.roles }
  const { kind, a: c1, b: c2, angle } = s.bg
  if (kind === 'color') out.backdrop = { color: c1 }
  if (kind === 'linear') out.backdrop = { gradient: { stops: [c1, c2], angle: Number(angle) } }
  if (kind === 'radial') out.backdrop = { gradient: { stops: [c1, c2], shape: 'radial' } }
  const radius = Number(s.radius), bw = Number(s.border)
  const edge = bw ? { borderColor: a['text-primary'] + '26', borderWidth: 1 } : {}
  out.style = {
    Text: { fontFamily: [s.font] },
    UserMessage: { backgroundColor: a['surface-3'], color: a['text-primary'], radius, paddingX: 14, paddingY: 10, ...edge },
    ToolUse: { backgroundColor: a['surface-2'], color: a['text-secondary'], radius: Math.min(radius, 12), paddingX: 8 },
  }
  if (s.bubbles === 'card') out.style.AssistantMessage = { backgroundColor: a['surface-1'], color: a['text-primary'], radius, padding: 14, ...edge }
  return out
}
export const encode = obj => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(obj)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
export const decode = code => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))))
