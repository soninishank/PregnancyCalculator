import { addDays, subDays, differenceInDays, startOfDay } from 'date-fns';

/**
 * Predicts next period dates based on historical data.
 * @param {Date} lastPeriodStart - Start date of the last period.
 * @param {number} cycleLength - Average length of the cycle (days).
 * @param {number} numberOfPredictions - How many future cycles to predict.
 */
export const predictCycles = (lastPeriodStart, cycleLength = 28, numberOfPredictions = 6) => {
    const predictions = [];
    let currentStart = new Date(lastPeriodStart);

    for (let i = 0; i < numberOfPredictions; i++) {
        const nextStart = addDays(currentStart, cycleLength);
        predictions.push(startOfDay(nextStart));
        currentStart = nextStart;
    }

    return predictions;
};

/**
 * Calculates the fertile window and ovulation day.
 * @param {Date} nextPeriodStart - Predicted start date of the next period.
 * @param {number} lutealPhaseLength - Length of the luteal phase (default 14 days).
 */
export const calculateFertility = (nextPeriodStart, lutealPhaseLength = 14) => {
    const ovulationDay = subDays(nextPeriodStart, lutealPhaseLength);
    const fertileWindowStart = subDays(ovulationDay, 5);
    const fertileWindowEnd = addDays(ovulationDay, 1);

    return {
        ovulationDay: startOfDay(ovulationDay),
        fertileWindow: {
            start: startOfDay(fertileWindowStart),
            end: startOfDay(fertileWindowEnd),
        },
    };
};

/**
 * Gets the current cycle day and status string.
 */
export const getCycleStatus = (lastPeriodStart, cycleLength = 28, periodDuration = 5, today = new Date()) => {
    const todayStart = startOfDay(new Date(today));
    const lastStart = startOfDay(new Date(lastPeriodStart));
    const daysSinceStart = differenceInDays(todayStart, lastStart);

    const currentCycleDay = (daysSinceStart % cycleLength) + 1;
    const daysUntilNext = cycleLength - (daysSinceStart % cycleLength);

    let status = 'Follicular Phase';
    if (currentCycleDay <= periodDuration) {
        status = 'Period Day';
    } else if (currentCycleDay >= (cycleLength - 16) && currentCycleDay <= (cycleLength - 11)) {
        status = 'Fertile Window';
    } else if (currentCycleDay > (cycleLength - 11)) {
        status = 'Luteal Phase';
    }

    return {
        currentDay: currentCycleDay,
        daysUntilNext,
        status,
    };
};
