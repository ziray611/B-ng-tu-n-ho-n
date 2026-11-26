import { ELEMENTS_PART_1 } from './elementsPart1';
import { ELEMENTS_PART_2 } from './elementsPart2';
import type { ElementData } from '../types/chemistry';

export const ELEMENTS: ElementData[] = [...ELEMENTS_PART_1, ...ELEMENTS_PART_2];

export const ELEMENT_BY_NUMBER: Record<number, ElementData> = Object.fromEntries(
  ELEMENTS.map((el) => [el.number, el])
);

export const SPECIAL_CONFIG_NUMBERS = [41, 44, 45, 46, 74, 78];

export const COLUMN_METADATA: Array<{
  col: number;
  group: string;
  valence: string;
}> = [
  { col: 1, group: 'IA', valence: 'ns¹' },
  { col: 2, group: 'IIA', valence: 'ns²' },
  { col: 3, group: 'IIIB', valence: '(n-1)d¹ns²' },
  { col: 4, group: 'IVB', valence: '(n-1)d²ns²' },
  { col: 5, group: 'VB', valence: '(n-1)d³ns²' },
  { col: 6, group: 'VIB', valence: '(n-1)d⁵ns¹' },
  { col: 7, group: 'VIIB', valence: '(n-1)d⁵ns²' },
  { col: 8, group: 'VIIIB', valence: '(n-1)d⁶ns²' },
  { col: 9, group: 'VIIIB', valence: '(n-1)d⁷ns²' },
  { col: 10, group: 'VIIIB', valence: '(n-1)d⁸ns²' },
  { col: 11, group: 'IB', valence: '(n-1)d¹⁰ns¹' },
  { col: 12, group: 'IIB', valence: '(n-1)d¹⁰ns²' },
  { col: 13, group: 'IIIA', valence: 'ns²np¹' },
  { col: 14, group: 'IVA', valence: 'ns²np²' },
  { col: 15, group: 'VA', valence: 'ns²np³' },
  { col: 16, group: 'VIA', valence: 'ns²np⁴' },
  { col: 17, group: 'VIIA', valence: 'ns²np⁵' },
  { col: 18, group: 'VIIIA', valence: 'ns²np⁶' },
];
