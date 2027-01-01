// The user's ranking of the lab's designs, best first. Ids are paths under ./designs.

/** Only the latest additions, newest first. They lead their tab and are marked new. */
export const recent: readonly string[] = [];

export const liked: readonly string[] = [
  'fronts/plain-art-gilded-dark-3',
  'fronts/plain-art-gilded-dark-2',
  'fronts/plain-art-gilded-dark',
  'fronts/plain-art-gilded',
  'fronts/plain-art',
  'fronts/plain-art-beads',
  'fronts/plain-art-framed',
  'fronts/occult-grimoire',
  'fronts/object-case-file',
  'fronts/challenges-torn-leaf',
  'fronts/reliquary',
  'fronts/reliquary-nocturne',
  'fronts/reliquary-votive',
  'fronts/plain-ornament',
  'fronts/plain-layers',
  'fronts/arcanum',
  'fronts/rite-offering',
  'fronts/arcana-crimson-star',
  'fronts/turning-prayer-drum',
  'fronts/challenges-astrolabe',
  'fronts/arcana-blasphemy',
  'fronts/object-leaded-window',
  'fronts/identity-ribbon',

  'backs/backs-aureole',
  'backs/backs-blasphemy',
  'backs/backs-crimson-moon',
  'backs/pathway-banner',
  'backs/backs-sealed-file',
  'backs/backs-bronze-table',
  'backs/gray-fog',

  'selectors/wax-drops',
  'selectors/prayer-beads',

  'methods/brass-amulets',
  'methods/divining-stones',
  'methods/node-tokens',

  'costs/spirit-flame-dark',
  'costs/spirit-flame-pathway',
  'costs/spirit-flame',
  'costs/ritual-flame',
  'costs/cogitation',

  'tiers/crest-tracery',
  'tiers/crests',

  'studies/challenges-peeking',
  'studies/identity-board',
  'studies/states-board',
  'studies/artfirst-artwork',
  'studies/artwork-ratio',
  'studies/backs-piles',

  'lenses/ribbons',
];

export const disliked: readonly string[] = [
  'fronts/plain-colour',
  'fronts/rite-altar-cloth',
  'fronts/occult-spirit-board',
  'fronts/turning-grimoire',
  'fronts/artfirst-keyhole',
  'fronts/artfirst-shard',
  'fronts/states-folio',

  'costs/spirit-pendulum',
  'costs/folio-seal',
  'costs/rose-window',
  'costs/case-seal',
  'costs/spirit-vision',
  'costs/spirit-threads',
  'costs/spirituality-wall',
  'costs/ether-aura',

  'tiers/crest-luminaries',
  'tiers/crest-seals',
];

export function byPreference(a: string, b: string) {
  // Recent additions, then liked, then unjudged, then disliked.
  const rank = (id: string) => {
    if (recent.includes(id)) return recent.indexOf(id) - recent.length;
    if (liked.includes(id)) return liked.indexOf(id);
    return disliked.includes(id) ? liked.length + 1 + disliked.indexOf(id) : liked.length;
  };
  return rank(a) - rank(b);
}

export const isNew = (id: string) => recent.includes(id);
