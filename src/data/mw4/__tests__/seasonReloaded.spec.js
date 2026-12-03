import { describe, expect, it } from 'vitest'
import { createApp, h, nextTick } from 'vue'
import { weaponsById } from '../../weapons'
import { getWeaponCamos } from '../catalog'
import { completionistCamos } from '../camos'
import { validateWeapons } from '../validate'
import { modeIds } from '../modes'
import { camoTogglePlan, sharedCompletion } from '../tracker'
import { emptySave, parseSave } from '../save'
import { camoCdnBase, camoImageUrl, missingCamoImageUrl } from '../artwork'
import { challengeText } from '../presentation'
import CamoImage from '@/components/CamoImage.vue'

const fixtures = {
  'jak-12': {
    levels: [10, 17, 24, 31, 38, 44, 51, 57],
    names: ['Landfall', 'High Woods', 'Lowtac'],
    images: ['landfall', 'high-woods', 'lowtac'],
    specials: [
      [
        ['jumping_kills', 20],
        ['jumping_kills', 75],
        ['jumping_kills', 15],
      ],
      [
        ['stationary_kills', 30],
        ['stationary_kills', 150],
        ['stationary_kills', 15],
      ],
      [
        ['sliding_kills', 40],
        ['jumping_kills', 100],
        ['jumping_kills', 20],
      ],
    ],
    completionist: [
      [
        ['kills_in_match', 15],
        ['kills_in_match', 100],
        ['kills_in_match', 8],
      ],
      [
        ['hipfire_kills', 50],
        ['hipfire_kills', 125],
        ['hipfire_kills', 25],
      ],
      [
        ['kills_without_reloading', 2, 25],
        ['kills_without_reloading', 2, 50],
        ['kills_without_reloading', 2, 15],
      ],
    ],
    specialText: [
      [
        'Get 20 Player Kills while Jumping.',
        'Get 75 Enemy Kills while Jumping.',
        'Get 15 Player Kills while Jumping.',
      ],
      [
        'Get 30 Kills while Not Moving against Players.',
        'Get 150 Kills while Not Moving against Enemies.',
        'Get 15 Kills while Not Moving against Players.',
      ],
      [
        'Get 40 Player Kills while Sliding.',
        'Get 100 Enemy Kills while Jumping.',
        'Get 20 Player Kills while Jumping.',
      ],
    ],
    completionistText: [
      [
        'Get 15 Player Kills in a Single Match.',
        'Get 100 Enemy Kills in a Single Match.',
        'Get 8 Player Kills in a Single Match.',
      ],
      [
        'Get 50 Hipfire Kills against Players.',
        'Get 125 Hipfire Kills against Enemies.',
        'Get 25 Hipfire Kills against Players.',
      ],
      [
        'Get 2 Player Kills without Reloading, 25 times.',
        'Get 2 Enemy Kills without Reloading, 50 times.',
        'Get 2 Player Kills without Reloading, 15 times.',
      ],
    ],
  },
  'zlr-talonhawk': {
    levels: [6, 11, 16, 21, 26, 31, 36, 41],
    names: ['Chemical Remix', 'Peat', 'Reef Wash'],
    images: ['chemical-remix', 'peat', 'reef-wash'],
    specials: [
      [
        ['jumping_kills', 25],
        ['jumping_kills', 100],
        ['jumping_kills', 15],
      ],
      [
        ['heavy_melee_finisher_kills', 25],
        ['heavy_melee_finisher_kills', 75],
        ['heavy_melee_finisher_kills', 15],
      ],
      [
        ['rapid_kills', 2, 25],
        ['rapid_kills', 2, 50],
        ['rapid_kills', 2, 15],
      ],
    ],
    completionist: [
      [
        ['kills_in_match', 15],
        ['kills_in_match', 100],
        ['kills_in_match', 8],
      ],
      [
        ['kills_without_dying', 3, 15],
        ['kills_without_damage', 3, 50],
        ['kills_without_dying', 3, 10],
      ],
      [
        ['kills_from_behind', 25],
        ['kills_from_behind', 75],
        ['kills_from_behind', 15],
      ],
    ],
    specialText: [
      [
        'Get 25 Player Kills while Jumping.',
        'Get 100 Enemy Kills while Jumping.',
        'Get 15 Player Kills while Jumping.',
      ],
      [
        'Get 25 Player Kills using the Heavy Melee Finisher.',
        'Get 75 Enemy Kills using the Heavy Melee Finisher.',
        'Get 15 Player Kills using the Heavy Melee Finisher.',
      ],
      [
        'Get 2 Kills within 5 Seconds against Players, 25 times.',
        'Get 2 Kills within 5 Seconds against Enemies, 50 times.',
        'Get 2 Kills within 5 Seconds against Players, 15 times.',
      ],
    ],
    completionistText: [
      [
        'Get 15 Player Kills in a Single Match.',
        'Get 100 Enemy Kills in a Single Match.',
        'Get 8 Player Kills in a Single Match.',
      ],
      [
        'Get 3 Player Kills without Dying, 15 times.',
        'Get 3 Enemy Kills without Taking Damage, 50 times.',
        'Get 3 Player Kills without Dying, 10 times.',
      ],
      [
        'Get 25 Player Kills from Behind.',
        'Get 75 Enemy Kills from Behind.',
        'Get 15 Player Kills from Behind.',
      ],
    ],
  },
}

function expectObjective(actual, [type, amount, times], modeIndex, text) {
  expect(actual).toEqual({
    status: 'available',
    type,
    amount,
    target: modeIndex === 1 ? 'enemies' : 'players',
    ...(times === undefined ? {} : { times }),
    description: text,
  })
  expect(challengeText(actual)).toBe(text)
}

describe.each(Object.keys(fixtures))('Season 1 Reloaded: %s', (id) => {
  const weapon = weaponsById[id]
  const fixture = fixtures[id]

  it('keeps stable identities, unknown maximums and Prestige requirements', () => {
    expect(validateWeapons([weapon])).toEqual([])
    expect(weapon.maxLevel).toBe(999)
    expect(weapon).not.toHaveProperty('maxWeaponUnlocks')
    expect(weapon.specialCamos.map((camo) => camo.id)).toEqual([
      'special-1',
      'special-2',
      'special-3',
    ])
    expect(weapon.prestigeCamos.map((camo) => camo.id)).toEqual([
      'pyroclast',
      'pyroclast-terminus',
      'pyroclast-scatter',
      'pyroclast-cascade',
    ])
    for (const camo of weapon.prestigeCamos) {
      expect(camo.requirements).toEqual([
        {
          type: 'unavailable',
          reason: 'Requirement pending. Camo progression details not published.',
        },
      ])
    }
    expect(weapon.specialCamos.map((camo) => camo.unlockRequirements)).toEqual(
      id === 'jak-12'
        ? Array.from({ length: 3 }, () => [
            {
              type: 'unavailable',
              reason: 'Requirement pending. Camo progression details not published.',
            },
          ])
        : [16, 31, 46].map((level) => [{ type: 'weapon_level', level }])
    )
  })

  it.each(modeIds)('populates exact objectives and level thresholds in %s', (mode) => {
    const modeIndex = modeIds.indexOf(mode)
    const camos = getWeaponCamos(weapon, mode)
    expect(weapon).not.toHaveProperty('militaryUnlockCounts')
    expect(camos.slice(0, 8).map((camo) => camo.challenge)).toEqual(
      fixture.levels.map((amount) => ({
        status: 'available',
        type: 'weapon_level',
        amount,
        target: 'weapon',
      }))
    )
    expect(camos.slice(8, 11).map((camo) => camo.name)).toEqual(fixture.names)
    fixture.specials.forEach((objectives, i) =>
      expectObjective(
        camos[8 + i].challenge,
        objectives[modeIndex],
        modeIndex,
        fixture.specialText[i][modeIndex]
      )
    )
    fixture.completionist.forEach((objectives, i) =>
      expectObjective(
        camos[11 + i].challenge,
        objectives[modeIndex],
        modeIndex,
        fixture.completionistText[i][modeIndex]
      )
    )
    const divergence = camos.at(-1)
    expect(divergence.prerequisite).toEqual({
      scope: 'arsenal',
      camoId: 'harmonic-break',
      count: 33,
    })
    expect(divergence.award).toBe('prerequisite')
    expect(camos.slice(11).map((camo) => camo.id)).toEqual(
      completionistCamos.map((camo) => camo.id)
    )
  })

  it('round-trips existing v1 flags and shares sequential completion across modes', () => {
    const backup = emptySave()
    backup.weapons[id] = { sharedCamos: { 'special-1': true, 'special-2': false, 'gold': true } }
    backup.prestige[id] = { pyroclast: true }
    const loaded = parseSave(JSON.stringify(backup))
    expect(loaded.weapons).toEqual(backup.weapons)
    expect(loaded.prestige).toEqual(backup.prestige)
    const flags = loaded.weapons[id].sharedCamos
    for (const mode of modeIds) {
      const camos = getWeaponCamos(weapon, mode)
      Object.assign(flags, camoTogglePlan(camos, 'divergence', flags).changes)
      expect(sharedCompletion({ ...weapon, available: true }, camos, flags).completed).toBe(15)
      Object.assign(flags, camoTogglePlan(camos, 'platinum', flags).changes)
      expect(flags.gold).toBe(true)
      for (const tier of ['platinum', 'harmonic-break', 'divergence'])
        expect(flags[tier]).toBe(false)
      Object.assign(flags, camoTogglePlan(camos, 'military-3', flags).changes)
      expect(camos.slice(0, 8).map((camo) => flags[camo.id])).toEqual([
        true,
        true,
        false,
        false,
        false,
        false,
        false,
        false,
      ])
      expect(flags['special-1']).toBe(true)
    }
    expect(parseSave(JSON.stringify(loaded)).weapons).toEqual(loaded.weapons)
  })

  it.each([0, 1, 2])(
    'uses CDN artwork and falls back when Special slot %i is missing',
    async (index) => {
      const camo = weapon.specialCamos[index]
      const url = camoCdnBase + fixture.images[index] + '.png'
      expect(camoImageUrl(camo)).toBe(url)
      const host = document.createElement('div')
      const app = createApp({ render: () => h(CamoImage, { camo }) })
      app.mount(host)
      try {
        expect(host.querySelector('img').getAttribute('src')).toBe(url)
        host.querySelector('img').dispatchEvent(new Event('error'))
        await nextTick()
        expect(host.querySelector('img').getAttribute('src')).toBe(missingCamoImageUrl)
        host.querySelector('img').dispatchEvent(new Event('error'))
        await nextTick()
        expect(host.querySelector('[role="img"]').getAttribute('aria-label')).toBe(
          camo.name + ' artwork unavailable'
        )
      } finally {
        app.unmount()
      }
    }
  )
})
