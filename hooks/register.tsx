import type { Register, ThemeSetArgs, EngineInterface } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene.js'

// Classic Christmas: snowy cream and pine by day; by night a cozy, cocoa-warm
// room lit with gold and candy colors.
export const { theme, problems } = makeColors({
  label: 'Winter Wonderland',
  roles: {
    accent: '#2f7a4c', // pine
    danger: '#c42a36', // cranberry
    success: '#4a9a3c', // holly leaf
    warning: '#c98d22', // gold
    pro: '#8a3d84', // sugarplum
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f4ede2',
        'surface-1': '#f8f3ea',
        'surface-2': '#fcf9f3',
        'text-primary': '#1f2a22',
        'text-secondary': '#435044',
        'text-muted': '#5b6559',
      },
    },
  },
  dark: {
    roles: {
      accent: '#e8b64c', // twinkle-light gold
      danger: '#ec5a62', // candy red
      success: '#74c463', // bright holly
      warning: '#f28f45', // fireside orange
      pro: '#d48ad6', // sugarplum
    },
    gray: {
      anchors: {
        'surface-0': '#2a2123',
        'surface-1': '#30272a',
        'surface-2': '#352b2e',
        'surface-3': '#382e31',
        'text-primary': '#fbf1e6',
        'text-secondary': '#e2d3c6',
        'text-muted': '#c0aea2',
      },
    },
  },
})

const SCENE_NAME = 'wonderland'
const GLASS = { blur: 16, opacity: 0.5 }

function look(snow: boolean): ThemeSetArgs {
  return snow ? { colors: theme, backdrop: { scene: SCENE_NAME, glass: GLASS } } : { colors: theme }
}

const FESTIVE = ['🎄', '⛄', '🎁', '❄️', '🦌', '🍪', '🔔', '🧦', '⭐', '🛷']

// Days from `now` (local date) to the next Christmas Day, with a festive
// emoji that changes each day.
export function countdown(now: Date): string {
  const y = now.getFullYear()
  const today = new Date(y, now.getMonth(), now.getDate())
  if (now.getMonth() === 11 && now.getDate() === 25) {
    return '🎅 Merry Christmas! 🎄🎁'
  }
  let xmas = new Date(y, 11, 25)
  if (today > xmas) {
    xmas = new Date(y + 1, 11, 25)
  }
  const days = Math.round((xmas.getTime() - today.getTime()) / 86400000)
  const icon = FESTIVE[days % FESTIVE.length] ?? '🎄'
  if (days === 1) {
    return `${icon} Christmas Eve! 1 sleep to go`
  }
  return `${icon} ${days} sleeps till Christmas`
}

async function isSnowing($: EngineInterface): Promise<boolean> {
  return (await $.store.get('snow')) !== false
}

async function showCountdown($: EngineInterface): Promise<void> {
  $.ui.status(countdown(new Date(await $.clock.now())))
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    await $.theme.set(look(await isSnowing($)))
    await $.command.register({
      name: 'snow',
      description: 'Turn the winter scene on or off (/snow, /snow on, /snow off)',
    })

    await showCountdown($)
    $.clock.every(60 * 60 * 1000, () => showCountdown($))

    return next(e)
  })

  on('command.run', { command: 'snow' }, async ($, e) => {
    const arg = e.args.trim().toLowerCase()
    const snow = arg === 'on' ? true : arg === 'off' ? false : !(await isSnowing($))
    await $.store.set('snow', snow)
    await $.theme.set(look(snow))

    return { text: snow ? '❄️⛄ Let it snow!' : 'Scene tucked away. The colors stay. 🎄' }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== SCENE_NAME) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return (
      <Svg
        source={SCENE}
        alt="A cartoon winter scene: a waving snowman, a decorated tree, a gingerbread cottage and a sleigh flying through falling snow"
        isInteractive
      />
    )
  })
}
