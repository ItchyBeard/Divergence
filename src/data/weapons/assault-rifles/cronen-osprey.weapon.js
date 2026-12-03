import { challenge, unavailable } from '../../mw4/challenges'

const pendingReason = 'Requirement pending. Camo progression details not published.'

export default {
  id: 'cronen-osprey',
  name: 'CRONEN OSPREY',
  category: 'assault-rifles',
  season: 1,
  releaseDate: '2026-11-06',
  maxLevel: 999,
  order: 8,
  militaryUnlockCounts: [6, 10, 12, 16, 19, 22, 24, 27],
  specialCamos: [
    [
      'In The Weeds',
      'in-the-weeds.png',
      12,
      challenge('hipfire_kills', 20, 'players'),
      challenge('hipfire_kills', 10, 'players'),
    ],
    [
      'Dark Ichor',
      'dark-ichor.png',
      23,
      challenge('ads_kills', 50, 'players'),
      challenge('ads_kills', 30, 'players'),
    ],
    [
      'Chained',
      'chained.png',
      29,
      challenge('kills_without_reloading', 2, 'players', 25),
      challenge('kills_without_reloading', 2, 'players', 20),
    ],
  ].map(([name, image, count, multiplayer, warzone], index) => ({
    id: `special-${index + 1}`,
    name,
    image,
    unlockRequirements: [{ type: 'weapon_unlocks', count }],
    challenges: {
      multiplayer,
      dmz: unavailable(pendingReason),
      warzone,
    },
  })),
  prestigeCamos: [
    {
      id: 'pyroclast',
      requirements: [{ type: 'weapon_prestige', required: true }],
    },
    {
      id: 'pyroclast-terminus',
      requirements: [
        { type: 'weapon_prestige', required: true },
        { type: 'player_prestige_master_level', level: 72 },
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
    challengeOverrides: [],
    notes: [],
  },
}
