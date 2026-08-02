import { match } from '@/utils/match';

describe('match utility', () => {
  it('returns correct case', () => {
    const result = match('a', { a: 1, b: 2 });
    expect(result).toBe(1);
  });

  it('returns default when missing', () => {
    const result = match('c', { a: 1, b: 2 }, 99);
    expect(result).toBe(99);
  });

  it('throws when missing and no default', () => {
    expect(() => match('c', { a: 1, b: 2 })).toThrow();
  });
});
