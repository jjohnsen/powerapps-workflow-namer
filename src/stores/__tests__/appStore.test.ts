import { beforeEach, describe, expect, it } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';
import { useAppStore } from '@/stores/appStore';

const baseSetup = () => {
  const store = useAppStore();
  store.workflowCategory = 'modern_flow';
  store.primaryEntity = 'Case';
  store.modernFlowTriggerName = 'Recurrence';
  store.shortDescription = 'Update SLA';
  return store;
};

describe('suggestedName', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('formats singular interval as Every(unit)', () => {
    const store = baseSetup();
    store.scheduleInterval = '1';
    store.scheduleFrequencyUnit = 'hour';

    expect(store.suggestedName).toBe('Case|Every(hour): Update SLA');
  });

  it('formats plural interval with units', () => {
    const store = baseSetup();
    store.scheduleInterval = '3';
    store.scheduleFrequencyUnit = 'hour';

    expect(store.suggestedName).toBe('Case|Every(3 hours): Update SLA');
  });

  it('includes day times when provided', () => {
    const store = baseSetup();
    store.scheduleInterval = '2';
    store.scheduleFrequencyUnit = 'day';
    store.scheduleAtHours = '01';
    store.scheduleAtMinutes = '23';

    expect(store.suggestedName).toBe('Case|Every(2 days@01:23): Update SLA');
  });

  it('uses day list for weekly interval of 1 with times', () => {
    const store = baseSetup();
    store.scheduleInterval = '1';
    store.scheduleFrequencyUnit = 'week';
    store.scheduleOnDays = ['mon', 'thu', 'sat'];
    store.scheduleAtHours = '4';
    store.scheduleAtMinutes = '12, 23';

    expect(store.suggestedName).toBe('Case|Every(mon,thu,sat@04:12,04:23): Update SLA');
  });

  it('allows day schedules without times', () => {
    const store = baseSetup();
    store.scheduleInterval = '3';
    store.scheduleFrequencyUnit = 'day';

    expect(store.suggestedName).toBe('Case|Every(3 days): Update SLA');
  });

  it('allows weekly schedules without days or times', () => {
    const store = baseSetup();
    store.scheduleInterval = '1';
    store.scheduleFrequencyUnit = 'week';

    expect(store.suggestedName).toBe('Case|Every(week): Update SLA');
  });

  it('keeps month singular with no extras', () => {
    const store = baseSetup();
    store.scheduleInterval = '1';
    store.scheduleFrequencyUnit = 'month';

    expect(store.suggestedName).toBe('Case|Every(month): Update SLA');
  });

  it('returns blank until required schedule fields are valid', () => {
    const store = baseSetup();
    store.scheduleInterval = '';
    store.scheduleFrequencyUnit = 'day';
    store.scheduleAtHours = '10';
    store.scheduleAtMinutes = '15';

    expect(store.suggestedName).toBe('');
  });
});
