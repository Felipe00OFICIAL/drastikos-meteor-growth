export const SPECIALTY_ROTATION_MS = 5000;

export const nextSpecialtyIndex = (current: number, count: number) =>
  count > 0 ? (current + 1) % count : 0;