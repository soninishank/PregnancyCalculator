import { getPregnancyInfo } from '../src/utils/pregnancy.js';
import { subWeeks } from 'date-fns';

describe('Pregnancy Logic', () => {
    test('getPregnancyInfo should calculate correct week and days', () => {
        const conceptionDate = subWeeks(new Date(), 10);
        const info = getPregnancyInfo(conceptionDate);

        expect(info.currentWeek).toBe(10);
        expect(info.babySize).toBe('Raspberry');
        expect(info.daysRemaining).toBeLessThanOrEqual(210);
    });

    test('getPregnancyInfo should handle milestone boundaries', () => {
        const conceptionDate = subWeeks(new Date(), 20);
        const info = getPregnancyInfo(conceptionDate);

        expect(info.currentWeek).toBe(20);
        expect(info.babySize).toBe('Banana');
    });
});
