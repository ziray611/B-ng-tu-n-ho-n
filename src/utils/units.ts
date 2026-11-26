import type { DensityUnit, EnergyUnit, TemperatureUnit, UnitSettings } from '../types/chemistry';

export const DEFAULT_UNIT_SETTINGS: UnitSettings = {
  temperature: 'C',
  density: 'g/cm3',
  energy: 'kJ/mol',
};

export function convertTemperature(celsius: number | null, unit: TemperatureUnit): number | null {
  if (celsius === null || Number.isNaN(celsius)) return null;
  switch (unit) {
    case 'C':
      return celsius;
    case 'F':
      return (celsius * 9) / 5 + 32;
    case 'K':
      return celsius + 273.15;
  }
}

export function formatTemperature(celsius: number | null, unit: TemperatureUnit): string {
  const val = convertTemperature(celsius, unit);
  if (val === null) return 'Chưa xác định';
  const rounded = Math.abs(val) >= 100 ? val.toFixed(1) : val.toFixed(2);
  const clean = rounded.replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
  const suffix = unit === 'C' ? '°C' : unit === 'F' ? '°F' : 'K';
  return `${clean} ${suffix}`;
}

export function convertDensity(gPerCm3: number | null, unit: DensityUnit): number | null {
  if (gPerCm3 === null || Number.isNaN(gPerCm3)) return null;
  switch (unit) {
    case 'g/cm3':
      return gPerCm3;
    case 'kg/m3':
      return gPerCm3 * 1000;
    case 'lb/ft3':
      return gPerCm3 * 62.42796;
  }
}

export function formatDensity(gPerCm3: number | null, unit: DensityUnit): string {
  const val = convertDensity(gPerCm3, unit);
  if (val === null) return 'Chưa xác định';
  let formatted: string;
  if (val < 0.01) {
    formatted = val.toPrecision(3);
  } else if (val >= 1000) {
    formatted = val.toFixed(1).replace(/\.0$/, '');
  } else {
    formatted = val.toFixed(3).replace(/\.?0+$/, '');
  }
  const suffix = unit === 'g/cm3' ? 'g/cm³' : unit === 'kg/m3' ? 'kg/m³' : 'lb/ft³';
  return `${formatted} ${suffix}`;
}

export function convertEnergy(kjPerMol: number | null, unit: EnergyUnit): number | null {
  if (kjPerMol === null || Number.isNaN(kjPerMol)) return null;
  switch (unit) {
    case 'kJ/mol':
      return kjPerMol;
    case 'eV':
      // 1 eV/atom = 96.48533212 kJ/mol
      return kjPerMol / 96.48533212;
  }
}

export function formatEnergy(kjPerMol: number | null, unit: EnergyUnit): string {
  const val = convertEnergy(kjPerMol, unit);
  if (val === null) return 'Chưa xác định';
  if (unit === 'kJ/mol') {
    return `${val.toFixed(1).replace(/\.0$/, '')} kJ/mol`;
  }
  return `${val.toFixed(2)} eV`;
}

export function formatAtomicMass(mass: number, isEstimated?: boolean): string {
  if (isEstimated) return `[${Math.round(mass)}]`;
  return mass.toFixed(3).replace(/\.?0+$/, '');
}
