// Per-logo shape, measured from the trimmed PNGs in src/assets/logos
// (2026-12-02): [aspect ratio (width / height), ink density (0-1: how much of
// the mark's box is filled)]. LogoGrid uses them to give every mark the same
// visual weight: wide wordmarks grow, square and solid ones shrink.
// A logo missing here falls back to a plain fit. Re-measure after adding one.
const LOGO_METRICS = {
  aarstiderne: [2.14, 0.14],
  'ad-service': [4.34, 0.39],
  apopro: [3.48, 0.15],
  crezu: [3.59, 0.39],
  'dagens-dk': [5.57, 0.61],
  'det-faglige-hus': [1.76, 0.19],
  dna: [1, 0.85],
  'economia-digital': [4.51, 0.3],
  'ekstra-bladet': [1.14, 0.75],
  elisa: [2.55, 0.39],
  energy: [0.55, 0.56],
  'jyllands-posten': [8.35, 0.39],
  lendo: [2.83, 0.38],
  oister: [2.92, 0.6],
  'periodista-digital': [7.59, 0.26],
  prestalo: [3.88, 0.32],
  talkmore: [5.39, 0.41],
  telia: [2.53, 0.36],
  telmore: [9.03, 0.36],
  tfbank: [4.38, 0.19],
  velkommen: [7.26, 0.47],
}

export default LOGO_METRICS
