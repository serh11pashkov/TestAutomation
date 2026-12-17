import { describe, it, expect } from 'vitest';
import { calcDiscountRate } from '../../src/discount';

describe('calcDiscountRate — експеримент з оракулом та мутаційні перевірки', () => {
  it('базові ставки для рівнів basic, silver, gold при subtotal < 2000', () => {
    expect(calcDiscountRate('basic', 500)).toBeCloseTo(0, 5);
    expect(calcDiscountRate('silver', 500)).toBeCloseTo(0.05, 5);
    expect(calcDiscountRate('gold', 500)).toBeCloseTo(0.1, 5);
  });

  it('межа 1999: надбавка +0.05 ще не застосовується', () => {
    expect(calcDiscountRate('basic', 1999)).toBeCloseTo(0, 5);
    expect(calcDiscountRate('gold', 1999)).toBeCloseTo(0.1, 5);
  });

  it('межа 2000 включно: застосовується надбавка +0.05', () => {
    expect(calcDiscountRate('basic', 2000)).toBeCloseTo(0.05, 5);
    expect(calcDiscountRate('silver', 2000)).toBeCloseTo(0.1, 5);
    expect(calcDiscountRate('gold', 2000)).toBeCloseTo(0.15, 5);
  });

  it('межа 2001: застосовується надбавка +0.05', () => {
    expect(calcDiscountRate('basic', 2001)).toBeCloseTo(0.05, 5);
  });

  it('промокод додається до ставки (межа 0.24 < 0.25)', () => {
    expect(calcDiscountRate('gold', 2000, 0.09)).toBeCloseTo(0.24, 5);
  });

  it('максимальна ставка рівно 0.25 не обрізається', () => {
    expect(calcDiscountRate('gold', 2000, 0.1)).toBeCloseTo(0.25, 5);
  });

  it('сума вище 0.25 обмежується максимумом 0.25 (0.30 -> 0.25)', () => {
    expect(calcDiscountRate('gold', 2000, 0.15)).toBeCloseTo(0.25, 5);
  });

  it('від’ємний promo викидає виняток INVALID_PROMO', () => {
    expect(() => calcDiscountRate('basic', 1000, -0.01)).toThrow(
      'INVALID_PROMO',
    );
  });
});
