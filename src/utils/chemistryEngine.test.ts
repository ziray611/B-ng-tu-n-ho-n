import test from 'node:test';
import assert from 'node:assert/strict';
import { balanceEquation, calculateMolarMass, gradeWorksheet, parseFormula } from './chemistryEngine';
import { convertDensity, convertEnergy, convertTemperature } from './units';
import type { WorksheetQuestion } from '../types/chemistry';

test('parseFormula handles parentheses, brackets, and hydrates', () => {
  assert.deepEqual(parseFormula('Ca3(PO4)2'), { Ca: 3, P: 2, O: 8 });
  assert.deepEqual(parseFormula('CuSO4.5H2O'), { Cu: 1, S: 1, O: 9, H: 10 });
  assert.deepEqual(parseFormula('K4[Fe(CN)6]'), { K: 4, Fe: 1, C: 6, N: 6 });
});

test('calculateMolarMass computes accurate molar mass and percentages', () => {
  const water = calculateMolarMass('H2O');
  assert.ok(Math.abs(water.totalMass - 18.015) < 0.01);
  const cuso45h2o = calculateMolarMass('CuSO4.5H2O');
  assert.ok(Math.abs(cuso45h2o.totalMass - 249.68) < 0.1);
  const sumPct = cuso45h2o.breakdown.reduce((acc, item) => acc + item.percentage, 0);
  assert.ok(Math.abs(sumPct - 100) < 0.001);
});

test('balanceEquation solves simple and complex redox equations', () => {
  const combustion = balanceEquation('Fe + O2 -> Fe2O3');
  assert.deepEqual(
    combustion.reactants.map((r) => r.coefficient),
    [4, 3]
  );
  assert.deepEqual(
    combustion.products.map((p) => p.coefficient),
    [2]
  );

  const kmno4 = balanceEquation('KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O');
  assert.deepEqual(
    kmno4.reactants.map((r) => r.coefficient),
    [2, 16]
  );
  assert.deepEqual(
    kmno4.products.map((p) => p.coefficient),
    [2, 2, 5, 8]
  );

  const cuHno3 = balanceEquation('Cu + HNO3 = Cu(NO3)2 + NO + H2O');
  assert.deepEqual(
    cuHno3.reactants.map((r) => r.coefficient),
    [3, 8]
  );
  assert.deepEqual(
    cuHno3.products.map((p) => p.coefficient),
    [3, 2, 4]
  );
});

test('unit conversions convert temperature, density, and energy accurately', () => {
  assert.equal(convertTemperature(0, 'K'), 273.15);
  assert.equal(convertTemperature(100, 'F'), 212);
  assert.equal(convertDensity(1, 'kg/m3'), 1000);
  assert.ok(Math.abs((convertEnergy(96.48533212, 'eV') ?? 0) - 1) < 0.0001);
});

test('gradeWorksheet scores MCQ and essay questions and returns wrong items', () => {
  const qs: WorksheetQuestion[] = [
    {
      id: 'q1',
      type: 'mcq',
      prompt: 'Số hiệu nguyên tử của Carbon là?',
      options: ['5', '6', '7', '8'],
      correctIndex: 1,
      sampleAnswer: '6',
      explanation: 'Carbon có Z = 6.',
    },
    {
      id: 'q2',
      type: 'essay',
      prompt: 'Viết cấu hình electron của Na (Z=11)',
      expectedKeywords: ['1s2', '2s2', '2p6', '3s1'],
      sampleAnswer: '1s2 2s2 2p6 3s1',
      explanation: 'Na có 11 electron phân bố 1s2 2s2 2p6 3s1.',
    },
  ];

  const report = gradeWorksheet(qs, { q1: 0 }, { q2: '1s2 2s2 2p6 3s1' });
  assert.equal(report.correctCount, 1);
  assert.equal(report.scoreOutOf10, 5);
  assert.equal(report.wrongItems.length, 1);
  assert.equal(report.wrongItems[0].question.id, 'q1');
});
