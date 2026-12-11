function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

/** Devuelve todos los elementos antes de repetir y evita repetir el último entre rondas. */
export function createShuffleBag<T>(items: readonly T[]): () => T {
  let queue: T[] = [];
  let last: T | undefined;

  return () => {
    if (queue.length === 0) {
      queue = shuffle(items);
      if (items.length > 1 && queue[queue.length - 1] === last) {
        queue.unshift(queue.pop() as T);
      }
    }
    last = queue.pop() as T;
    return last;
  };
}

/** Generador determinista para composiciones que no deben cambiar entre renders. */
export function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
