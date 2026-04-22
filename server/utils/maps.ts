const MAP_NAMES: Record<string, string> = {
  de_dust2: 'Dust2',
  de_mirage: 'Mirage',
  de_inferno: 'Inferno',
  de_nuke: 'Nuke',
  de_overpass: 'Overpass',
  de_vertigo: 'Vertigo',
  de_ancient: 'Ancient',
  de_anubis: 'Anubis',
  de_train: 'Train',
};

export function formatMapName(raw: string): string {
  return MAP_NAMES[raw] ?? raw.replace(/^de_/, '').replace(/^\w/, c => c.toUpperCase());
}
