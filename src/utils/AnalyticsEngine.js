import { addDays, differenceInDays, format } from 'date-fns';

/**
 * Advanced Analytics Engine for Women's Health Tracking
 * Provides AI-powered pattern recognition and predictive insights
 */

// ==================== CYCLE PREDICTIONS ====================

/**
 * Predict next N periods based on historical data
 * @param {string} lastPeriodStart - Last period start date
 * @param {number} cycleLength - Average cycle length
 * @param {Array} history - Array of previous cycles
 * @param {number} monthsAhead - How many months to predict (default 12)
 * @returns {Array} Predicted periods with confidence levels
 */
export const predictNextPeriods = (lastPeriodStart, cycleLength, history = [], monthsAhead = 12) => {
    if (!lastPeriodStart || !cycleLength) return [];

    const predictions = [];
    const lastDate = new Date(lastPeriodStart);

    // Calculate cycle variability from history
    const variability = calculateCycleVariability(history);

    for (let i = 1; i <= monthsAhead; i++) {
        const predictedDate = addDays(lastDate, cycleLength * i);
        const confidence = calculatePredictionConfidence(i, variability, history.length);

        predictions.push({
            date: format(predictedDate, 'yyyy-MM-dd'),
            cycleNumber: i,
            confidence, // 'high' | 'medium' | 'low'
            rangeStart: format(addDays(predictedDate, -variability), 'yyyy-MM-dd'),
            rangeEnd: format(addDays(predictedDate, variability), 'yyyy-MM-dd'),
        });
    }

    return predictions;
};

/**
 * Predict ovulation dates based on cycle data
 */
export const predictOvulation = (lastPeriodStart, cycleLength, periodDuration) => {
    if (!lastPeriodStart || !cycleLength) return null;

    const predictions = [];
    const lastDate = new Date(lastPeriodStart);

    // Ovulation typically occurs 12-14 days before next period
    const ovulationDayInCycle = cycleLength - 14;

    for (let i = 0; i < 6; i++) { // Predict next 6 ovulations
        const cycleStart = addDays(lastDate, cycleLength * i);
        const ovulationDate = addDays(cycleStart, ovulationDayInCycle);

        predictions.push({
            date: format(ovulationDate, 'yyyy-MM-dd'),
            cycleNumber: i + 1,
            confidence: i === 0 ? 'high' : i <= 2 ? 'medium' : 'low',
        });
    }

    return predictions;
};

/**
 * Calculate fertile windows (6 days before ovulation)
 */
export const predictFertileWindows = (ovulationPredictions) => {
    if (!ovulationPredictions || ovulationPredictions.length === 0) return [];

    return ovulationPredictions.map(ov => ({
        cycleNumber: ov.cycleNumber,
        start: format(addDays(new Date(ov.date), -5), 'yyyy-MM-dd'),
        peak: ov.date,
        end: format(addDays(new Date(ov.date), 1), 'yyyy-MM-dd'),
        confidence: ov.confidence,
    }));
};

/**
 * Predict PMS onset (typically 5-7 days before period)
 */
export const predictPMSOnset = (periodPredictions) => {
    if (!periodPredictions || periodPredictions.length === 0) return [];

    return periodPredictions.map(period => ({
        date: format(addDays(new Date(period.date), -7), 'yyyy-MM-dd'),
        periodDate: period.date,
        confidence: period.confidence,
    }));
};

// ==================== SYMPTOM ANALYSIS ====================

/**
 * Analyze symptom patterns across cycle phases
 * @param {Array} symptomLogs - Array of symptom logs with dates
 * @param {string} lastPeriodStart 
 * @param {number} cycleLength 
 * @returns {Object} Symptoms organized by cycle phase
 */
export const analyzeSymptomsByPhase = (symptomLogs, lastPeriodStart, cycleLength) => {
    if (!symptomLogs || symptomLogs.length === 0) return {};

    const phaseSymptoms = {
        menstrual: [], // Days 1-5
        follicular: [], // Days 6-13
        ovulatory: [], // Days 14-16
        luteal: [], // Days 17-28
    };

    symptomLogs.forEach(log => {
        const dayInCycle = calculateDayInCycle(log.date, lastPeriodStart, cycleLength);
        const phase = getCyclePhase(dayInCycle, cycleLength);

        if (phaseSymptoms[phase]) {
            log.symptoms.forEach(symptom => {
                const existing = phaseSymptoms[phase].find(s => s.id === symptom.id);
                if (existing) {
                    existing.count++;
                    existing.totalSeverity += symptom.severity;
                    existing.avgSeverity = existing.totalSeverity / existing.count;
                } else {
                    phaseSymptoms[phase].push({
                        id: symptom.id,
                        count: 1,
                        totalSeverity: symptom.severity,
                        avgSeverity: symptom.severity,
                    });
                }
            });
        }
    });

    // Sort by frequency
    Object.keys(phaseSymptoms).forEach(phase => {
        phaseSymptoms[phase].sort((a, b) => b.count - a.count);
    });

    return phaseSymptoms;
};

/**
 * Find symptom correlations (symptoms that often appear together)
 */
export const findSymptomCorrelations = (symptomLogs) => {
    if (!symptomLogs || symptomLogs.length < 10) return [];

    const correlations = {};

    symptomLogs.forEach(log => {
        const symptomIds = log.symptoms.map(s => s.id);

        // Check all pairs
        for (let i = 0; i < symptomIds.length; i++) {
            for (let j = i + 1; j < symptomIds.length; j++) {
                const pair = [symptomIds[i], symptomIds[j]].sort().join('|');
                correlations[pair] = (correlations[pair] || 0) + 1;
            }
        }
    });

    // Convert to array and filter by minimum occurrences
    const correlationArray = Object.entries(correlations)
        .map(([pair, count]) => {
            const [symptom1, symptom2] = pair.split('|');
            return { symptom1, symptom2, count, percentage: (count / symptomLogs.length) * 100 };
        })
        .filter(c => c.count >= 3) // At least 3 occurrences
        .sort((a, b) => b.count - a.count);

    return correlationArray;
};

/**
 * Predict upcoming symptoms for next 7 days
 */
export const predictSymptomForecast = (symptomLogs, lastPeriodStart, cycleLength, forecastDays = 7) => {
    if (!symptomLogs || symptomLogs.length === 0) return [];

    const phaseSymptoms = analyzeSymptomsByPhase(symptomLogs, lastPeriodStart, cycleLength);
    const forecast = [];
    const today = new Date();

    for (let i = 0; i < forecastDays; i++) {
        const forecastDate = addDays(today, i);
        const dayInCycle = calculateDayInCycle(format(forecastDate, 'yyyy-MM-dd'), lastPeriodStart, cycleLength);
        const phase = getCyclePhase(dayInCycle, cycleLength);

        const likelySymptoms = phaseSymptoms[phase]
            ?.filter(s => s.count >= 2) // Only symptoms that appeared at least twice in this phase
            .slice(0, 5) // Top 5
            .map(s => ({
                id: s.id,
                probability: Math.min(95, (s.count / symptomLogs.length) * 100 * 2),
                expectedSeverity: Math.round(s.avgSeverity),
            })) || [];

        forecast.push({
            date: format(forecastDate, 'yyyy-MM-dd'),
            phase,
            dayInCycle,
            symptoms: likelySymptoms,
        });
    }

    return forecast;
};

// ==================== MOOD ANALYSIS ====================

/**
 * Analyze mood patterns by cycle phase
 */
export const analyzeMoodPatterns = (moodLogs, lastPeriodStart, cycleLength) => {
    if (!moodLogs || moodLogs.length === 0) return {};

    const phaseMoods = {
        menstrual: {},
        follicular: {},
        ovulatory: {},
        luteal: {},
    };

    moodLogs.forEach(log => {
        const dayInCycle = calculateDayInCycle(log.date, lastPeriodStart, cycleLength);
        const phase = getCyclePhase(dayInCycle, cycleLength);

        if (phaseMoods[phase]) {
            if (!phaseMoods[phase][log.mood]) {
                phaseMoods[phase][log.mood] = { count: 0, totalIntensity: 0 };
            }
            phaseMoods[phase][log.mood].count++;
            phaseMoods[phase][log.mood].totalIntensity += log.intensity;
        }
    });

    // Calculate averages and percentages
    Object.keys(phaseMoods).forEach(phase => {
        const totalLogs = Object.values(phaseMoods[phase]).reduce((sum, m) => sum + m.count, 0);

        Object.keys(phaseMoods[phase]).forEach(mood => {
            phaseMoods[phase][mood].avgIntensity =
                phaseMoods[phase][mood].totalIntensity / phaseMoods[phase][mood].count;
            phaseMoods[phase][mood].percentage =
                (phaseMoods[phase][mood].count / totalLogs) * 100;
        });
    });

    return phaseMoods;
};

/**
 * Identify mood triggers by finding correlations with other logged data
 */
export const identifyMoodTriggers = (moodLogs, sleepLogs, exerciseLogs) => {
    const triggers = {
        sleep: { good: [], poor: [] },
        exercise: { yes: [], no: [] },
    };

    moodLogs.forEach(moodLog => {
        const sleepLog = sleepLogs.find(s => s.date === moodLog.date);
        const exerciseLog = exerciseLogs.find(e => e.date === moodLog.date);

        // Sleep correlation
        if (sleepLog) {
            const category = sleepLog.quality >= 7 ? 'good' : 'poor';
            triggers.sleep[category].push({ mood: moodLog.mood, intensity: moodLog.intensity });
        }

        // Exercise correlation
        if (exerciseLog) {
            triggers.exercise.yes.push({ mood: moodLog.mood, intensity: moodLog.intensity });
        } else {
            triggers.exercise.no.push({ mood: moodLog.mood, intensity: moodLog.intensity });
        }
    });

    return triggers;
};

// ==================== IRREGULARITY DETECTION ====================

/**
 * Detect cycle irregularities and potential health issues
 */
export const detectIrregularities = (history, symptomLogs, moodLogs) => {
    const irregularities = [];
    const healthAlerts = [];

    // Check for highly irregular cycles (variation > 7 days)
    const variability = calculateCycleVariability(history);
    if (variability > 7) {
        irregularities.push({
            type: 'irregular_cycles',
            severity: 'medium',
            message: 'Your cycles vary by more than 7 days. Consider consulting a healthcare provider.',
            recommendation: 'Track for 3 more months and discuss with your doctor.',
        });
    }

    // Check for very long cycles (>35 days)
    const avgCycleLength = history.reduce((sum, h) => sum + (h.length || 28), 0) / (history.length || 1);
    if (avgCycleLength > 35) {
        irregularities.push({
            type: 'long_cycles',
            severity: 'medium',
            message: 'Your average cycle length is longer than typical (21-35 days).',
            recommendation: 'This could indicate PCOS or other conditions. Consult your doctor.',
        });
    }

    // Check for severe symptoms that appear frequently
    const severeSymptoms = symptomLogs
        .flatMap(log => log.symptoms)
        .filter(s => s.severity >= 8);

    if (severeSymptoms.length > symptomLogs.length * 0.3) {
        healthAlerts.push({
            type: 'severe_symptoms',
            severity: 'high',
            message: 'You\'re experiencing severe symptoms (8+/10) frequently.',
            recommendation: 'Consider discussing pain management with your healthcare provider.',
        });
    }

    // Check for persistent negative moods
    const negativeMoods = ['sad', 'anxious', 'irritable', 'angry', 'overwhelmed'];
    const recentNegativeMoods = moodLogs
        .slice(-14) // Last 14 logs
        .filter(m => negativeMoods.includes(m.mood) && m.intensity >= 7);

    if (recentNegativeMoods.length >= 10) {
        healthAlerts.push({
            type: 'persistent_negative_mood',
            severity: 'high',
            message: 'You\'ve logged intense negative moods frequently over the past 2 weeks.',
            recommendation: 'Consider reaching out to a mental health professional for support.',
        });
    }

    return { irregularities, healthAlerts };
};

// ==================== HELPER FUNCTIONS ====================

const calculateDayInCycle = (date, lastPeriodStart, cycleLength) => {
    const daysSinceLastPeriod = differenceInDays(new Date(date), new Date(lastPeriodStart));
    return (daysSinceLastPeriod % cycleLength) + 1;
};

const getCyclePhase = (dayInCycle, cycleLength, periodDuration = 5) => {
    if (dayInCycle <= periodDuration) return 'menstrual';
    if (dayInCycle <= 13) return 'follicular';
    if (dayInCycle <= 16) return 'ovulatory';
    return 'luteal';
};

const calculateCycleVariability = (history) => {
    if (!history || history.length < 2) return 2; // Default low variability

    const lengths = history.map(h => h.length || 28);
    const avg = lengths.reduce((sum, l) => sum + l, 0) / lengths.length;
    const variance = lengths.reduce((sum, l) => sum + Math.pow(l - avg, 2), 0) / lengths.length;

    return Math.round(Math.sqrt(variance));
};

const calculatePredictionConfidence = (monthsOut, variability, historyLength) => {
    if (historyLength < 3) return 'low';
    if (monthsOut <= 3 && variability <= 3 && historyLength >= 6) return 'high';
    if (monthsOut <= 6 && variability <= 5) return 'medium';
    return 'low';
};

// ==================== COMPARATIVE INSIGHTS ====================

/**
 * Generate anonymous comparative insights (simulated population data)
 * In production, this would use anonymized aggregate data
 */
export const generateComparativeInsights = (userProfile, symptomLogs, cycleLength) => {
    const insights = [];

    // Simulate population averages (these would be real aggregated data in production)
    const populationAvgCycleLength = 28;
    const populationSymptomFrequency = {
        cramps: 70,
        bloating: 65,
        mood_swings: 60,
        fatigue: 55,
    };

    if (Math.abs(cycleLength - populationAvgCycleLength) <= 3) {
        insights.push({
            type: 'cycle_length',
            message: `Your cycle length (${cycleLength} days) is within the typical range. About 65% of people have cycles between 25-31 days.`,
            comparison: 'average',
        });
    }

    // Compare symptom frequency
    const userSymptomFreq = {};
    symptomLogs.forEach(log => {
        log.symptoms.forEach(s => {
            userSymptomFreq[s.id] = (userSymptomFreq[s.id] || 0) + 1;
        });
    });

    Object.keys(populationSymptomFrequency).forEach(symptomId => {
        const userFreq = ((userSymptomFreq[symptomId] || 0) / symptomLogs.length) * 100;
        const popFreq = populationSymptomFrequency[symptomId];

        if (Math.abs(userFreq - popFreq) < 15) {
            insights.push({
                type: 'symptom_comparison',
                symptom: symptomId,
                message: `${Math.round(popFreq)}% of people experience ${symptomId}. You're experiencing it at a similar rate.`,
                comparison: 'similar',
            });
        }
    });

    return insights;
};

export default {
    predictNextPeriods,
    predictOvulation,
    predictFertileWindows,
    predictPMSOnset,
    analyzeSymptomsByPhase,
    findSymptomCorrelations,
    predictSymptomForecast,
    analyzeMoodPatterns,
    identifyMoodTriggers,
    detectIrregularities,
    generateComparativeInsights,
};
