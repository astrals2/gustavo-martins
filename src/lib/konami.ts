const CODE = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];

/** Retorna um detector: true quando a última tecla completa a sequência. */
export function konami(): (key: string) => boolean {
  let recent: string[] = [];
  return (key) => {
    recent = [...recent, key.toLowerCase()].slice(-CODE.length);
    const hit = CODE.every((k, i) => recent[i] === k);
    if (hit) recent = [];
    return hit;
  };
}
