/* eslint-disable no-console */
import { predictCycles, calculateFertility, getCycleStatus } from './src/utils/predictions.js';
import { getPregnancyInfo } from './src/utils/pregnancy.js';
import { format, subWeeks } from 'date-fns';

function assert(condition, message) {
    if (!condition) {
        console.error('❌ FAIL:', message);
        process.exit(1);
    }
    console.log('✅ PASS:', message);
}

console.log('--- Running Logic Verification ---');

// 1. Cycle Predictions
const lastPeriodStart = new Date('2026-01-01');
const predictions = predictCycles(lastPeriodStart, 28, 3);
assert(predictions.length === 3, 'predictCycles returns 3 predictions');
assert(format(predictions[0], 'yyyy-MM-dd') === '2026-01-29', 'First prediction is correct');

// 2. Fertility
const nextStep = new Date('2026-01-29');
const { ovulationDay, fertileWindow } = calculateFertility(nextStep);
assert(format(ovulationDay, 'yyyy-MM-dd') === '2026-01-15', 'Ovulation day calculation is correct');
assert(format(fertileWindow.start, 'yyyy-MM-dd') === '2026-01-10', 'Fertile window start is correct');

// 3. Cycle Status
const today = new Date('2026-01-18');
const mockLastStart = new Date('2026-01-01');
const status = getCycleStatus(mockLastStart, 28, 5, today); // Pass today explicitly
assert(status.currentDay === 18, 'Cycle day identified correctly');
assert(status.status === 'Luteal Phase', 'Cycle phase (Luteal Phase) identified correctly');

// 4. Pregnancy
const conceptionDate = subWeeks(new Date(), 10);
const pregInfo = getPregnancyInfo(conceptionDate);
assert(pregInfo.currentWeek === 10, 'Pregnancy week calculation is correct');
assert(pregInfo.babySize === 'Raspberry', 'Baby size identification is correct');

console.log('--- All Logic Verified Successfully ---');
