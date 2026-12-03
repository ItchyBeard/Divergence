import { challenge } from '../../mw4/challenges'

export default {
  id: 'jak-12',
  name: 'JAK 12',
  category: 'shotguns',
  season: 1,
  releaseDate: '2026-12-02',
  maxLevel: 999,
  order: 2,
  militaryUnlockLevels: [10, 17, 24, 31, 38, 44, 51, 57],
  specialCamos: [
    {
      id: 'landfall',
      name: 'Landfall',
      unlockRequirements: [{ type: 'weapon_unlocks', count: 12 }],
      challenges: {
        multiplayer: {
          ...challenge('jumping_kills', 20, 'players'),
          description: 'Get 20 Player Kills while Jumping.',
        },
        dmz: {
          ...challenge('jumping_kills', 75, 'enemies'),
          description: 'Get 75 Enemy Kills while Jumping.',
        },
        warzone: {
          ...challenge('jumping_kills', 15, 'players'),
          description: 'Get 15 Player Kills while Jumping.',
        },
      },
    },
    {
      id: 'high-woods',
      name: 'High Woods',
      unlockRequirements: [{ type: 'weapon_unlocks', count: 21 }],
      challenges: {
        multiplayer: {
          ...challenge('stationary_kills', 30, 'players'),
          description: 'Get 30 Kills while Not Moving against Players.',
        },
        dmz: {
          ...challenge('stationary_kills', 150, 'enemies'),
          description: 'Get 150 Kills while Not Moving against Enemies.',
        },
        warzone: {
          ...challenge('stationary_kills', 15, 'players'),
          description: 'Get 15 Kills while Not Moving against Players.',
        },
      },
    },
    {
      id: 'lowtac',
      name: 'Lowtac',
      unlockRequirements: [{ type: 'weapon_unlocks', count: 30 }],
      challenges: {
        multiplayer: {
          ...challenge('sliding_kills', 40, 'players'),
          description: 'Get 40 Player Kills while Sliding.',
        },
        dmz: {
          ...challenge('jumping_kills', 100, 'enemies'),
          description: 'Get 100 Enemy Kills while Jumping.',
        },
        warzone: {
          ...challenge('jumping_kills', 20, 'players'),
          description: 'Get 20 Player Kills while Jumping.',
        },
      },
    },
  ],
  prestigeCamos: [
    {
      id: 'pyroclast',
      requirements: [{ type: 'weapon_prestige', required: true }],
    },
    {
      id: 'pyroclast-terminus',
      requirements: [
        { type: 'weapon_prestige', required: true },
        { type: 'player_prestige_master_level', level: 62 },
      ],
    },
    {
      id: 'pyroclast-scatter',
      requirements: [
        { type: 'weapon_prestige', required: true },
        { type: 'player_prestige_master_level', level: 150 },
      ],
    },
    {
      id: 'pyroclast-cascade',
      requirements: [
        { type: 'weapon_prestige', required: true },
        { type: 'player_prestige_master_level', level: 250 },
      ],
    },
  ],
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
          ...challenge('hipfire_kills', 50, 'players'),
          description: 'Get 50 Hipfire Kills against Players.',
        },
        reason: 'Weapon-specific objective.',
      },
      {
        camoId: 'platinum',
        mode: 'dmz',
        challenge: {
          ...challenge('hipfire_kills', 125, 'enemies'),
          description: 'Get 125 Hipfire Kills against Enemies.',
        },
        reason: 'Weapon-specific objective.',
      },
      {
        camoId: 'platinum',
        mode: 'warzone',
        challenge: {
          ...challenge('hipfire_kills', 25, 'players'),
          description: 'Get 25 Hipfire Kills against Players.',
        },
        reason: 'Weapon-specific objective.',
      },
      {
        camoId: 'harmonic-break',
        mode: 'multiplayer',
        challenge: {
          ...challenge('kills_without_reloading', 2, 'players', 25),
          description: 'Get 2 Player Kills without Reloading, 25 times.',
        },
        reason: 'Weapon-specific objective.',
      },
      {
        camoId: 'harmonic-break',
        mode: 'dmz',
        challenge: {
          ...challenge('kills_without_reloading', 2, 'enemies', 50),
          description: 'Get 2 Enemy Kills without Reloading, 50 times.',
        },
        reason: 'Weapon-specific objective.',
      },
      {
        camoId: 'harmonic-break',
        mode: 'warzone',
        challenge: {
          ...challenge('kills_without_reloading', 2, 'players', 15),
          description: 'Get 2 Player Kills without Reloading, 15 times.',
        },
        reason: 'Weapon-specific objective.',
      },
    ],
    notes: [],
  },
}
