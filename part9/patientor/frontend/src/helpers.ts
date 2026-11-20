export function parseCommaList(value: FormDataEntryValue | null): string[] {
  if (typeof value !== 'string') return [];
  return value
    .split(',')
    .map(item => item.trim())
    .filter(Boolean);
}

export function isString(value: unknown): value is string {
  return typeof value === 'string';
}

export function isNumer(value: unknown): value is number {
  return typeof value === 'number';
}

export function simpleFormParser(raw: { [k: string]: FormDataEntryValue }) {
  if (raw.type === 'HealthCheck') {
    return {
      ...raw,
      diagnosisCodes: parseCommaList(raw.diagnosisCodes),
      healthCheckRating: Number(raw.healthCheckRating)
    };
  } else if (raw.type === 'Hospital') {
    return {
      ...raw,
      diagnosisCodes: parseCommaList(raw.diagnosisCodes),
      discharge: {
        date: raw.dischargeDate,
        criteria: raw.dischargeCriteria
      }
    };
  } else if (raw.type === 'OccupationalHealthcare') {
    return {
      ...raw,
      diagnosisCodes: parseCommaList(raw.diagnosisCodes),
      sickLeave: {
        startDate: raw.sickLeaveStartDate,
        endDate: raw.sickLeaveEndDate
      }
    };
  } else {
    throw Error('Unsuported type');
  }
}
