// Metadata for all 6 Playable Character POV Storylines (Chapters 1-6 each!)
// Full POV scripts live in: js/pov-torrence.js, js/pov-birkz.js, js/pov-weliem.js, js/pov-ylera.js, js/pov-iezen.js

window.POV_START_NODES = {
  lea: 'start',
  torrence: 'pov_torrence_start',
  birkz: 'pov_birkz_start',
  weliem: 'pov_weliem_start',
  ylera: 'pov_ylera_start',
  iezen: 'pov_iezen_start',
};

window.POV_POWER_PILLS = {
  torrence: { label: 'WIND', color: '#38bdf8', states: { calm: 'CALM BREEZE', steady: 'STEADY WIND', gust: 'GUSTING!', flustered: 'SWIRLING NERVES' } },
  birkz: { label: 'GRAVITY', color: '#a855f7', states: { grounded: 'GROUNDED', warm: 'LIGHT & WARM', floating: 'PEBBLES FLOATING!', heavy: 'PROTECTIVE PULL' } },
  weliem: { label: 'SHADOW', color: '#64748b', states: { focused: 'RAZOR FOCUSED', blitz: 'BLITZ SPEED', guarded: 'GUARDED', fierce: 'SHADOWS CRACKLING' } },
  ylera: { label: 'MIST', color: '#c084fc', states: { cozy: 'COZY MIST', bubbly: 'SPARKLING', scheming: 'MATCHMAKING SCHEME!', fierce: 'LOYAL STORM' } },
  iezen: { label: 'RAIN', color: '#0284c7', states: { drizzle: 'COOL DRIZZLE', rival: 'JEALOUS THUNDER', storm: 'STORM BUILDING', clearing: 'SKIES CLEARING' } },
};
