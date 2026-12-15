export function cn(...inputs) {
  const classes = [];

  for (const input of inputs) {
    if (!input) continue;
    if (typeof input === 'string' || typeof input === 'number') {
      classes.push(String(input));
      continue;
    }
    if (Array.isArray(input)) {
      const nested = cn(...input);
      if (nested) classes.push(nested);
      continue;
    }
    if (typeof input === 'object') {
      for (const [name, on] of Object.entries(input)) {
        if (on) classes.push(name);
      }
    }
  }

  return classes.join(' ').replace(/\s+/g, ' ').trim();
}
