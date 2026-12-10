// Marks, percentage and CGPA helpers for Indian school and college students. Pure functions.

export interface SubjectMarks {
  readonly name: string;
  readonly obtained: number;
  readonly max: number;
}

export interface PercentageResult {
  readonly obtained: number;
  readonly max: number;
  readonly percent: number;
}

function assertFinite(value: number, label: string): void {
  if (!Number.isFinite(value)) throw new Error(`${label} must be a number`);
}

/** Aggregate percentage over subjects. Rejects negative marks and marks above the maximum. */
export function percentage(subjects: readonly SubjectMarks[]): PercentageResult {
  let obtained = 0;
  let max = 0;
  for (const s of subjects) {
    assertFinite(s.obtained, `${s.name} marks`);
    assertFinite(s.max, `${s.name} maximum`);
    if (s.max <= 0) throw new Error(`${s.name}: maximum marks must be above 0`);
    if (s.obtained < 0 || s.obtained > s.max)
      throw new Error(`${s.name}: marks must be between 0 and ${s.max}`);
    obtained += s.obtained;
    max += s.max;
  }
  return { obtained, max, percent: max === 0 ? 0 : round2((obtained / max) * 100) };
}

/** "Best of five" used by many boards: the five highest subject percentages, averaged. */
export function bestOfFive(subjects: readonly SubjectMarks[]): PercentageResult {
  if (subjects.length < 5) throw new Error('Best of five needs at least five subjects');
  const scored = subjects
    .map((s) => ({ s, p: percentage([s]).percent }))
    .sort((a, b) => b.p - a.p)
    .slice(0, 5)
    .map((x) => x.s);
  return percentage(scored);
}

/**
 * CBSE states: percentage of marks = CGPA × 9.5 (the factor CBSE published for its CGPA years).
 * Many universities use their own factor, so the factor is a parameter.
 */
export function cgpaToPercent(cgpa: number, factor = 9.5, scale = 10): number {
  assertFinite(cgpa, 'CGPA');
  if (cgpa < 0 || cgpa > scale) throw new Error(`CGPA must be between 0 and ${scale}`);
  return round2(cgpa * factor);
}

export function percentToCgpa(percent: number, factor = 9.5, scale = 10): number {
  assertFinite(percent, 'Percentage');
  if (percent < 0 || percent > 100) throw new Error('Percentage must be between 0 and 100');
  return round2(Math.min(scale, percent / factor));
}

export interface Course {
  readonly credits: number;
  readonly gradePoint: number;
}

/** Credit-weighted grade point average (SGPA or CGPA). */
export function weightedGpa(courses: readonly Course[]): number {
  let credits = 0;
  let points = 0;
  for (const c of courses) {
    assertFinite(c.credits, 'Credits');
    assertFinite(c.gradePoint, 'Grade point');
    if (c.credits < 0) throw new Error('Credits cannot be negative');
    credits += c.credits;
    points += c.credits * c.gradePoint;
  }
  return credits === 0 ? 0 : round2(points / credits);
}

/** Marks still needed in the remaining papers to reach a target overall percentage. */
export function marksNeeded(
  target: number,
  scoredSoFar: number,
  maxSoFar: number,
  maxRemaining: number,
): number {
  for (const [v, l] of [
    [target, 'Target'],
    [scoredSoFar, 'Marks so far'],
    [maxSoFar, 'Maximum so far'],
    [maxRemaining, 'Remaining maximum'],
  ] as const)
    assertFinite(v, l);
  const needed = (target / 100) * (maxSoFar + maxRemaining) - scoredSoFar;
  return round2(Math.max(0, needed));
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
