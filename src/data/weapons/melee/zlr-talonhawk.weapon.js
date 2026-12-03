import { challenge } from '../../mw4/challenges'

const pendingReason = 'Requirement pending. Camo progression details not published.'

export default {
  id: 'zlr-talonhawk',
  name: 'ZLR TALONHAWK',
  category: 'melee',
  season: 1,
  releaseDate: '2026-12-02',
  maxLevel: 999,
  militaryUnlockLevels: [6, 11, 16, 21, 26, 31, 36, 41],
  specialCamos: [
    {
      id: 'special-1',
      name: 'Chemical Remix',
      image: 'chemical-remix.png',
      unlockRequirements: [{ type: 'weapon_level', level: 16 }],
      challenges: {
        multiplayer: {
          ...challenge('jumping_kills', 25, 'players'),
          description: 'Get 25 Player Kills while Jumping.',
        },
        dmz: {
          ...challenge('jumping_kills', 100, 'enemies'),
          description: 'Get 100 Enemy Kills while Jumping.',
        },
        warzone: {
          ...challenge('jumping_kills', 15, 'players'),
          description: 'Get 15 Player Kills while Jumping.',
        },
      },
    },
    {
      id: 'special-2',
      name: 'Peat',
      image: 'peat.png',
      unlockRequirements: [{ type: 'weapon_level', level: 31 }],
      challenges: {
        multiplayer: {
          ...challenge('heavy_melee_finisher_kills', 25, 'players'),
          description: 'Get 25 Player Kills using the Heavy Melee Finisher.',
        },
        dmz: {
          ...challenge('heavy_melee_finisher_kills', 75, 'enemies'),
          description: 'Get 75 Enemy Kills using the Heavy Melee Finisher.',
        },
        warzone: {
          ...challenge('heavy_melee_finisher_kills', 15, 'players'),
          description: 'Get 15 Player Kills using the Heavy Melee Finisher.',
        },
      },
    },
    {
      id: 'special-3',
      name: 'Reef Wash',
      image: 'reef-wash.png',
      unlockRequirements: [{ type: 'weapon_level', level: 46 }],
      challenges: {
        multiplayer: {
          ...challenge('rapid_kills', 2, 'players', 25),
          description: 'Get 2 Kills within 5 Seconds against Players, 25 times.',
        },
        dmz: {
          ...challenge('rapid_kills', 2, 'enemies', 50),
          description: 'Get 2 Kills within 5 Seconds against Enemies, 50 times.',
        },
        warzone: {
          ...challenge('rapid_kills', 2, 'players', 15),
          description: 'Get 2 Kills within 5 Seconds against Players, 15 times.',
        },
      },
    },
  ],
  prestigeCamos: ['pyroclast', 'pyroclast-terminus', 'pyroclast-scatter', 'pyroclast-cascade'].map(
    (id) => ({
      id,
      requirements: [{ type: 'unavailable', reason: pendingReason }],
    })
  ),
  exceptions: {
    challengeOverrides: [
      {
        camoId: 'gold',
        mode: 'multiplayer',
        challenge: {
          ...challenge('kills_in_match', 15, 'players'),
          description: 'Get 15 Player Kills in a Single Match.',
        },
        reason: 'Weapon-specific objective.',
      },
      {
        camoId: 'gold',
        mode: 'dmz',
        challenge: {
          ...challenge('kills_in_match', 100, 'enemies'),
          description: 'Get 100 Enemy Kills in a Single Match.',
        },
        reason: 'Weapon-specific objective.',
      },
      {
        camoId: 'gold',
        mode: 'warzone',
        challenge: {
          ...challenge('kills_in_match', 8, 'players'),
          description: 'Get 8 Player Kills in a Single Match.',
        },
        reason: 'Weapon-specific objective.',
      },
      {
        camoId: 'platinum',
        mode: 'multiplayer',
        challenge: {
          ...challenge('kills_without_dying', 3, 'players', 15),
          description: 'Get 3 Player Kills without Dying, 15 times.',
        },
        reason: 'Weapon-specific objective.',
      },
      {
        camoId: 'platinum',
        mode: 'dmz',
        challenge: {
          ...challenge('kills_without_damage', 3, 'enemies', 50),
          description: 'Get 3 Enemy Kills without Taking Damage, 50 times.',
        },
        reason: 'Weapon-specific objective.',
      },
      {
        camoId: 'platinum',
        mode: 'warzone',
        challenge: {
          ...challenge('kills_without_dying', 3, 'players', 10),
          description: 'Get 3 Player Kills without Dying, 10 times.',
        },
        reason: 'Weapon-specific objective.',
      },
      {
        camoId: 'harmonic-break',
        mode: 'multiplayer',
        challenge: {
          ...challenge('kills_from_behind', 25, 'players'),
          description: 'Get 25 Player Kills from Behind.',
        },
        reason: 'Weapon-specific objective.',
      },
      {
        camoId: 'harmonic-break',
        mode: 'dmz',
        challenge: {
          ...challenge('kills_from_behind', 75, 'enemies'),
          description: 'Get 75 Enemy Kills from Behind.',
        },
        reason: 'Weapon-specific objective.',
      },
      {
        camoId: 'harmonic-break',
        mode: 'warzone',
        challenge: {
          ...challenge('kills_from_behind', 15, 'players'),
          description: 'Get 15 Player Kills from Behind.',
        },
        reason: 'Weapon-specific objective.',
      },
    ],
    notes: [],
  },
}
