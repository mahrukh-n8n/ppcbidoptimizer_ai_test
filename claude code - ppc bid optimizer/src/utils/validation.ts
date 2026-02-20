// Input validation utilities

/**
 * Check if a value is a valid bid (non-negative number)
 */
export function isValidBid(value: string | number): boolean {
  if (value === '' || value === '-') return false;
  const num = typeof value === 'string' ? parseFloat(value) : value;
  return !isNaN(num) && num >= 0;
}

/**
 * Check if a value is a valid modifier (can be negative or positive)
 */
export function isValidModifier(value: string | number): boolean {
  if (value === '' || value === '-') return false;
  const num = typeof value === 'string' ? parseFloat(value) : value;
  return !isNaN(num);
}

/**
 * Safely parse a number, returning 0 if invalid
 */
export function parseNumberOrZero(value: string | number): number {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  return isNaN(num) ? 0 : num;
}
