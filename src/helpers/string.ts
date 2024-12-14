export function abbreviate(input: string): string {
  const words = input.split(' ');
  const abbreviation = words.map((word) => word.charAt(0)).join('');

  return abbreviation.toUpperCase();
}
