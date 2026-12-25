export const roles = [
  'primary',
  'secondary',
  'success',
  'warning',
  'danger',
  'info',
] as const
export type Role = (typeof roles)[number]

export const presets = {
  radius: { default: [], none: [0, 0, 0], small: [2, 4, 6], large: [10, 14, 18] },
  density: { default: 0, compact: 0.8, comfortable: 1.25 },
  border: { default: '', none: '0px', thick: '2px' },
  font: {
    default: '',
    system: 'system-ui, sans-serif',
    serif: 'Georgia, serif',
    mono: 'ui-monospace, Consolas, monospace',
  },
}
export type PresetKey = keyof typeof presets

export type Settings = {
  colors: Partial<Record<Role, string>>
  choices: Partial<Record<PresetKey, string>>
}
export const empty: Settings = { colors: {}, choices: {} }

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const mix = (color: string, other: string, amount: number) =>
  `color-mix(in oklab, ${color}, ${other} ${amount}%)`
const both = (light: string, dark: string) => `light-dark(${light}, ${dark})`

/** Turns editor settings into --kg-* overrides. */
export function toVariables({ colors, choices }: Settings): Record<string, string> {
  const vars: Record<string, string> = {}

  for (const role of roles) {
    const color = colors[role]
    if (!color) continue
    // Pick the text color with the higher contrast, then move hover away from it.
    const l = luminance(color)
    const whiteText = 1.05 / (l + 0.05) >= (l + 0.05) / 0.05
    const away = whiteText ? 'black' : 'white'
    const dark = mix(color, 'white', 35)
    const name = `--kg-color-${role}`
    const text = both(whiteText ? '#fff' : '#000', '#000')

    for (const [suffix, amount] of [
      ['', 0],
      ['-hover', 15],
      ['-active', 30],
    ] as const) {
      vars[name + suffix] = both(mix(color, away, amount), mix(dark, 'white', amount))
      vars[`${name}${suffix}-foreground`] = text
    }
    vars[`${name}-subtle`] = both(mix(color, 'white', 90), mix(color, 'black', 65))
    vars[`${name}-subtle-hover`] = both(mix(color, 'white', 80), mix(color, 'black', 50))
    vars[`${name}-subtle-foreground`] = both(
      mix(color, 'black', 45),
      mix(color, 'white', 70),
    )
    if (role === 'primary') vars['--kg-color-focus-ring'] = `var(${name})`
  }

  const radius = presets.radius[choices.radius as keyof typeof presets.radius] ?? []
  radius.forEach((px, i) => (vars[`--kg-radius-${['sm', 'md', 'lg'][i]}`] = `${px}px`))

  const scale = presets.density[choices.density as keyof typeof presets.density]
  if (scale) {
    for (const step of [1, 2, 3, 4, 6, 8]) {
      vars[`--kg-space-${step}`] = `${step * 0.25 * scale}rem`
    }
  }

  const border = presets.border[choices.border as keyof typeof presets.border]
  if (border) vars['--kg-border-width'] = border
  const font = presets.font[choices.font as keyof typeof presets.font]
  if (font) vars['--kg-font-family'] = font

  return vars
}

export function toCss(settings: Settings) {
  const lines = Object.entries(toVariables(settings)).map(([k, v]) => `  ${k}: ${v};`)
  return `:root {\n${lines.join('\n')}\n}\n`
}
