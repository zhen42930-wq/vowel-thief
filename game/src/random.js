// A tiny seedable random source (mulberry32). One seed always deals the same
// run, which is what makes the screenshot scenes repeatable: seed 1 in a
// ?shot= URL rebuilds the exact frame the maker captured.
export function createRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick one item from a non-empty list with the given random source. */
export function pickFrom(next, list) {
  return list[Math.floor(next() * list.length)];
}
