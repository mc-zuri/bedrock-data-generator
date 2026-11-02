// Strings the client has and no build's server does: the en_US.lang of a client's experimental resource pack, whose
// behavior pack the server ships without it (bedrock-data has a server's packs only). Each set is copied from the
// first client that has it, and is what the language says from that version on, a key of the server's over it.
import { compareVersions } from '../../versions.ts'

interface ClientStrings {
  /** the first version whose client has them */
  from: string
  /** the client's resource pack they are in */
  pack: string
  strings: Record<string, string>
}

const CLIENT_STRINGS: ClientStrings[] = [
  {
    // 1.26.60.5's client: the freezing effect (effects.json.gz's effect.freezing), its potions and its arrow
    from: '1.26.60',
    pack: 'experimental_y_2026_drop_4',
    strings: {
      'effect.freezing': 'Freezing',
      'potion.freezing': 'Freezing',
      'potion.freezing.name': 'Potion of Freezing',
      'potion.freezing.splash.name': 'Splash Potion of Freezing',
      'potion.freezing.linger.name': 'Lingering Potion of Freezing',
      'tipped_arrow.effect.freezing': 'Arrow of Freezing',
    },
  },
]

/** The client-only strings of a build, by key. */
export function clientStrings(build: string): Map<string, string> {
  return new Map(CLIENT_STRINGS.filter(({ from }) => compareVersions(build, from) >= 0).flatMap(({ strings }) => Object.entries(strings)))
}
