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
    store.schedule.interval = '1';
    store.schedule.frequency = 'hour';

    expect(store.suggestedName).toBe('Case|Every(hour): Update SLA');
  });

  it('formats plural interval with units', () => {
    const store = baseSetup();
    store.schedule.interval = '3';
    store.schedule.frequency = 'hour';

    expect(store.suggestedName).toBe('Case|Every(3 hours): Update SLA');
  });

  it('includes day times when provided', () => {
    const store = baseSetup();
    store.schedule.interval = '2';
    store.schedule.frequency = 'day';
    store.schedule.schedule.hours = '01';
    store.schedule.schedule.minutes = '23';

    expect(store.suggestedName).toBe('Case|Every(2 days@01:23): Update SLA');
  });

  it('uses day list for weekly interval of 1 with times', () => {
    const store = baseSetup();
    store.schedule.interval = '1';
    store.schedule.frequency = 'week';
    store.schedule.schedule.weekDays = ['mon', 'thu', 'sat'];
    store.schedule.schedule.hours = '4';
    store.schedule.schedule.minutes = '12, 23';

    expect(store.suggestedName).toBe('Case|Every(mon,thu,sat@04:12,04:23): Update SLA');
  });

  it('allows day schedules without times', () => {
    const store = baseSetup();
    store.schedule.interval = '3';
    store.schedule.frequency = 'day';

    expect(store.suggestedName).toBe('Case|Every(3 days): Update SLA');
  });

  it('allows weekly schedules without days or times', () => {
    const store = baseSetup();
    store.schedule.interval = '1';
    store.schedule.frequency = 'week';

    expect(store.suggestedName).toBe('Case|Every(week): Update SLA');
  });

  it('keeps month singular with no extras', () => {
    const store = baseSetup();
    store.schedule.interval = '1';
    store.schedule.frequency = 'month';

    expect(store.suggestedName).toBe('Case|Every(month): Update SLA');
  });

  it('returns blank until required schedule fields are valid', () => {
    const store = baseSetup();
    store.schedule.interval = '';
    store.schedule.frequency = 'day';
    store.schedule.schedule.hours = '10';
    store.schedule.schedule.minutes = '15';

    expect(store.suggestedName).toBe('');
  });
});
