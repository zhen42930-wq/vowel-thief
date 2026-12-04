// The word bank for The Vowel Thief. Every entry is one target word, a short
// clue that never names the word, and a tier: 1 warms up, 2 is the everyday
// middle, 3 is the long-word endgame. Each word holds at least two vowels,
// because a word with one vowel leaves the thief nothing worth stealing.
export const VOWELS = ['A', 'E', 'I', 'O', 'U'];

export const WORDS = [
  // Tier 1: five letters, friendly first rounds.
  { w: 'APPLE', c: 'Crunchy red fruit', t: 1 },
  { w: 'TIGER', c: 'Striped big cat', t: 1 },
  { w: 'BREAD', c: 'Baked sandwich base', t: 1 },
  { w: 'PIANO', c: 'Keys and pedals instrument', t: 1 },
  { w: 'CLOUD', c: 'Floating fluffy sky puff', t: 1 },
  { w: 'RIVER', c: 'Flowing water path', t: 1 },
  { w: 'MOUSE', c: 'Small squeaky rodent', t: 1 },
  { w: 'OCEAN', c: 'Vast salty waters', t: 1 },
  { w: 'HORSE', c: 'Galloping farm animal', t: 1 },
  { w: 'SNAKE', c: 'Slithering legless reptile', t: 1 },
  { w: 'SUGAR', c: 'Sweet white granules', t: 1 },
  { w: 'LEMON', c: 'Sour yellow citrus fruit', t: 1 },
  { w: 'EAGLE', c: 'Soaring sharp-eyed bird', t: 1 },
  { w: 'BEACH', c: 'Sandy shore by the sea', t: 1 },
  { w: 'MUSIC', c: 'Organised pleasing sounds', t: 1 },
  { w: 'ROBIN', c: 'Red-breasted garden bird', t: 1 },
  { w: 'GRAPE', c: 'Small purple fruit cluster', t: 1 },
  { w: 'SHEEP', c: 'Woolly farm flock animal', t: 1 },
  { w: 'FEAST', c: 'Large celebratory meal', t: 1 },
  { w: 'JUICE', c: 'Squeezed fruit drink', t: 1 },
  { w: 'TOAST', c: 'Browned sliced bread', t: 1 },
  { w: 'ZEBRA', c: 'Striped African horse cousin', t: 1 },
  { w: 'PIZZA', c: 'Cheesy round sliced supper', t: 1 },
  { w: 'KOALA', c: 'Eucalyptus-eating marsupial', t: 1 },
  { w: 'VIOLA', c: 'Small stringed orchestra instrument', t: 1 },
  { w: 'BEANS', c: 'Pod-grown protein seeds', t: 1 },
  // Tier 2: six and seven letters, the everyday middle of a run.
  { w: 'GIRAFFE', c: 'Tall long-necked animal', t: 2 },
  { w: 'ORANGE', c: 'Round citrus fruit', t: 2 },
  { w: 'GUITAR', c: 'Six-stringed strummer', t: 2 },
  { w: 'ROCKET', c: 'Space-bound projectile', t: 2 },
  { w: 'TENNIS', c: 'Racket and net sport', t: 2 },
  { w: 'DOLPHIN', c: 'Clever clicking sea mammal', t: 2 },
  { w: 'BANANA', c: 'Curved yellow fruit', t: 2 },
  { w: 'CASTLE', c: 'Stone fortress with towers', t: 2 },
  { w: 'PARROT', c: 'Colourful talking bird', t: 2 },
  { w: 'PUMPKIN', c: 'Orange autumn gourd', t: 2 },
  { w: 'VIOLIN', c: 'Bowed four-stringed instrument', t: 2 },
  { w: 'RABBIT', c: 'Long-eared hopper', t: 2 },
  { w: 'SILVER', c: 'Shiny grey metal', t: 2 },
  { w: 'PEPPER', c: 'Spicy seasoning shaker', t: 2 },
  { w: 'TUNNEL', c: 'Underground passage', t: 2 },
  { w: 'MONKEY', c: 'Tree-swinging primate', t: 2 },
  { w: 'WINTER', c: 'Cold snowy season', t: 2 },
  { w: 'GARDEN', c: 'Planted backyard plot', t: 2 },
  { w: 'PUZZLE', c: 'Brain-teasing game', t: 2 },
  { w: 'CHEESE', c: 'Dairy block mice dream of', t: 2 },
  { w: 'FLOWER', c: 'Blooming colourful plant part', t: 2 },
  { w: 'DRAGON', c: 'Fire-breathing myth beast', t: 2 },
  { w: 'ISLAND', c: 'Land surrounded by water', t: 2 },
  { w: 'SOCCER', c: 'Kicking goal sport', t: 2 },
  { w: 'PENCIL', c: 'Graphite writing tool', t: 2 },
  { w: 'COOKIE', c: 'Sweet baked treat', t: 2 },
  // Tier 3: the long haul, where the big points live.
  { w: 'ELEPHANT', c: 'Huge trunked mammal', t: 3 },
  { w: 'UMBRELLA', c: 'Rain shield you hold', t: 3 },
  { w: 'KANGAROO', c: 'Pouched hopping Australian', t: 3 },
  { w: 'MOUNTAIN', c: 'Towering rocky peak', t: 3 },
  { w: 'SANDWICH', c: 'Filling between two slices', t: 3 },
  { w: 'BUTTERFLY', c: 'Winged colourful flier', t: 3 },
  { w: 'ASTRONAUT', c: 'Space suit explorer', t: 3 },
  { w: 'CHOCOLATE', c: 'Cocoa sweet treat', t: 3 },
  { w: 'TELESCOPE', c: 'Star-gazing tube device', t: 3 },
  { w: 'PINEAPPLE', c: 'Spiky tropical fruit', t: 3 },
  { w: 'ORCHESTRA', c: 'Large classical ensemble', t: 3 },
  { w: 'VOLCANO', c: 'Erupting lava mountain', t: 3 },
  { w: 'BICYCLE', c: 'Two-wheeled pedalled ride', t: 3 },
  { w: 'SQUIRREL', c: 'Bushy-tailed nut hoarder', t: 3 },
  { w: 'TREASURE', c: 'Buried chest riches', t: 3 },
  { w: 'COMPUTER', c: 'Screen and keyboard machine', t: 3 },
  { w: 'DINOSAUR', c: 'Prehistoric giant reptile', t: 3 },
  { w: 'CALENDAR', c: 'Date-tracking wall chart', t: 3 },
  { w: 'HOSPITAL', c: 'Place for medical care', t: 3 },
  { w: 'PENGUIN', c: 'Tuxedo waddling bird', t: 3 },
  { w: 'BLANKET', c: 'Warm bed cover', t: 3 },
  { w: 'AIRPLANE', c: 'Winged flying machine', t: 3 },
  { w: 'CAMPFIRE', c: 'Outdoor wood blaze', t: 3 },
  { w: 'SUNFLOWER', c: 'Tall yellow-seeded bloom', t: 3 },
  { w: 'DIAMOND', c: 'Sparkling hard gem', t: 3 },
  { w: 'RAINBOW', c: 'Colourful arc after rain', t: 3 },
  { w: 'PIRATE', c: 'Treasure-seeking sea rogue', t: 3 },
  { w: 'JOURNEY', c: 'Long trip adventure', t: 3 },
];

/** The words of one tier, in bank order. */
export function wordsOfTier(tier) {
  return WORDS.filter((entry) => entry.t === tier);
}

/** Which tier a run is on after `solved` words: words grow as the score climbs. */
export function tierForSolved(solved) {
  if (solved >= 6) return 3;
  if (solved >= 3) return 2;
  return 1;
}
