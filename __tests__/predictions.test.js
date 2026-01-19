import { predictCycles, calculateFertility, getCycleStatus } from '../src/utils/predictions.js';
import { format } from 'date-fns';

describe('Cycle Logic - Predictions', () => {
    const lastPeriodStart = new Date('2026-01-01');
    const cycleLength = 28;

    test('predictCycles should return correct number of future dates', () => {
        const predictions = predictCycles(lastPeriodStart, cycleLength, 3);
        expect(predictions.length).toBe(3);
        expect(format(predictions[0], 'yyyy-MM-dd')).toBe('2026-01-29');
    });

    test('calculateFertility should identify ovulation day correctly', () => {
        const nextPeriodStart = new Date('2026-01-29');
        const { ovulationDay, fertileWindow } = calculateFertility(nextPeriodStart);

        // Ovulation is usually 14 days before next period
        expect(format(ovulationDay, 'yyyy-MM-dd')).toBe('2026-01-15');
        expect(format(fertileWindow.start, 'yyyy-MM-dd')).toBe('2026-01-10');
    });

    test('getCycleStatus should correctly identify current phase', () => {
        const today = new Date('2026-01-18');
        const mockLastStart = new Date('2026-01-01');
        const status = getCycleStatus(mockLastStart, 28, 5, today);

        expect(status.currentDay).toBe(18);
        expect(status.status).toBe('Luteal Phase');
    });
});
