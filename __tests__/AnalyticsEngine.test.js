import {
    predictNextPeriods,
    predictOvulation,
    predictFertileWindows,
    predictPMSOnset,
    analyzeSymptomsByPhase,
    findSymptomCorrelations,
    predictSymptomForecast,
    analyzeMoodPatterns,
    detectIrregularities,
} from '../src/utils/AnalyticsEngine';

describe('AnalyticsEngine', () => {
    describe('predictNextPeriods', () => {
        it('should predict next periods with correct dates', () => {
            const lastPeriodStart = '2024-01-01';
            const cycleLength = 28;
            const predictions = predictNextPeriods(lastPeriodStart, cycleLength, [], 3);

            expect(predictions).toHaveLength(3);
            expect(predictions[0].date).toBe('2024-01-29');
            expect(predictions[1].date).toBe('2024-02-26');
            expect(predictions[2].date).toBe('2024-03-25');
        });

        it('should calculate confidence based on history', () => {
            const lastPeriodStart = '2024-01-01';
            const cycleLength = 28;
            const history = [
                { length: 28 },
                { length: 28 },
                { length: 28 },
                { length: 28 },
                { length: 28 },
                { length: 28 },
            ];

            const predictions = predictNextPeriods(lastPeriodStart, cycleLength, history, 12);

            // First 3 predictions should be high confidence
            expect(predictions[0].confidence).toBe('high');
            expect(predictions[1].confidence).toBe('high');
            expect(predictions[2].confidence).toBe('high');

            // Later predictions should have lower confidence
            expect(predictions[11].confidence).toBe('low');
        });

        it('should provide date ranges based on variability', () => {
            const lastPeriodStart = '2024-01-01';
            const cycleLength = 28;
            const history = [
                { length: 26 },
                { length: 30 },
                { length: 28 },
                { length: 29 },
            ];

            const predictions = predictNextPeriods(lastPeriodStart, cycleLength, history);

            expect(predictions[0].rangeStart).toBeDefined();
            expect(predictions[0].rangeEnd).toBeDefined();
        });

        it('should handle empty history', () => {
            const lastPeriodStart = '2024-01-01';
            const cycleLength = 28;
            const predictions = predictNextPeriods(lastPeriodStart, cycleLength, []);

            expect(predictions).toHaveLength(12); // default months
            expect(predictions[0].confidence).toBe('low');
        });
    });

    describe('predictOvulation', () => {
        it('should predict ovulation dates correctly', () => {
            const lastPeriodStart = '2024-01-01';
            const cycleLength = 28;
            const predictions = predictOvulation(lastPeriodStart, cycleLength, 5);

            expect(predictions).toHaveLength(6);
            // Ovulation is typically day 14 of cycle (cycleLength - 14)
            expect(predictions[0].date).toBe('2024-01-15');
        });

        it('should mark first prediction with high confidence', () => {
            const lastPeriodStart = '2024-01-01';
            const cycleLength = 28;
            const predictions = predictOvulation(lastPeriodStart, cycleLength, 5);

            expect(predictions[0].confidence).toBe('high');
            expect(predictions[1].confidence).toBe('medium');
            expect(predictions[5].confidence).toBe('low');
        });

        it('should handle different cycle lengths', () => {
            const lastPeriodStart = '2024-01-01';
            const cycleLength = 35;
            const predictions = predictOvulation(lastPeriodStart, cycleLength, 5);

            // For 35-day cycle, ovulation should be around day 21 (35-14)
            expect(predictions[0].date).toBe('2024-01-22');
        });
    });

    describe('predictFertileWindows', () => {
        it('should create fertile windows from ovulation predictions', () => {
            const ovulationPredictions = [
                { date: '2024-01-15', cycleNumber: 1, confidence: 'high' },
                { date: '2024-02-12', cycleNumber: 2, confidence: 'medium' },
            ];

            const fertileWindows = predictFertileWindows(ovulationPredictions);

            expect(fertileWindows).toHaveLength(2);
            expect(fertileWindows[0].peak).toBe('2024-01-15');
            expect(fertileWindows[0].start).toBe('2024-01-10'); // 5 days before
            expect(fertileWindows[0].end).toBe('2024-01-16'); // 1 day after
        });

        it('should handle empty ovulation predictions', () => {
            const fertileWindows = predictFertileWindows([]);
            expect(fertileWindows).toEqual([]);
        });
    });

    describe('predictPMSOnset', () => {
        it('should predict PMS onset dates', () => {
            const periodPredictions = [
                { date: '2024-01-29', confidence: 'high' },
                { date: '2024-02-26', confidence: 'high' },
            ];

            const pmsOnset = predictPMSOnset(periodPredictions);

            expect(pmsOnset).toHaveLength(2);
            expect(pmsOnset[0].date).toBe('2024-01-22'); // 7 days before period
            expect(pmsOnset[0].periodDate).toBe('2024-01-29');
        });
    });

    describe('analyzeSymptomsByPhase', () => {
        it('should group symptoms by cycle phase', () => {
            const symptomLogs = [
                { date: '2024-01-02', symptoms: [{ id: 'cramps', severity: 8 }] },
                { date: '2024-01-03', symptoms: [{ id: 'cramps', severity: 7 }] },
                { date: '2024-01-15', symptoms: [{ id: 'bloating', severity: 5 }] },
            ];

            const lastPeriodStart = '2024-01-01';
            const cycleLength = 28;

            const phaseSymptoms = analyzeSymptomsByPhase(symptomLogs, lastPeriodStart, cycleLength);

            expect(phaseSymptoms.menstrual).toBeDefined();
            expect(phaseSymptoms.menstrual.length).toBeGreaterThan(0);
            expect(phaseSymptoms.menstrual[0].id).toBe('cramps');
            expect(phaseSymptoms.menstrual[0].avgSeverity).toBe(7.5);
        });

        it('should handle empty symptom logs', () => {
            const phaseSymptoms = analyzeSymptomsByPhase([], '2024-01-01', 28);
            expect(phaseSymptoms).toEqual({});
        });
    });

    describe('findSymptomCorrelations', () => {
        it('should find symptoms that appear together', () => {
            const symptomLogs = [
                { date: '2024-01-01', symptoms: [{ id: 'cramps' }, { id: 'bloating' }] },
                { date: '2024-01-02', symptoms: [{ id: 'cramps' }, { id: 'bloating' }] },
                { date: '2024-01-03', symptoms: [{ id: 'cramps' }, { id: 'bloating' }] },
                { date: '2024-01-04', symptoms: [{ id: 'cramps' }, { id: 'bloating' }] },
            ];

            const correlations = findSymptomCorrelations(symptomLogs);

            expect(correlations.length).toBeGreaterThan(0);
            expect(correlations[0].symptom1).toBe('bloating');
            expect(correlations[0].symptom2).toBe('cramps');
            expect(correlations[0].count).toBe(4);
        });

        it('should filter out low-occurrence correlations', () => {
            const symptomLogs = [
                { date: '2024-01-01', symptoms: [{ id: 'cramps' }, { id: 'bloating' }] },
                { date: '2024-01-02', symptoms: [{ id: 'headache' }, { id: 'nausea' }] },
            ];

            const correlations = findSymptomCorrelations(symptomLogs);

            // Should filter out correlations with less than 3 occurrences
            expect(correlations).toHaveLength(0);
        });

        it('should handle insufficient data', () => {
            const symptomLogs = [
                { date: '2024-01-01', symptoms: [{ id: 'cramps' }] },
            ];

            const correlations = findSymptomCorrelations(symptomLogs);
            expect(correlations).toEqual([]);
        });
    });

    describe('analyzeMoodPatterns', () => {
        it('should analyze mood patterns by phase', () => {
            const moodLogs = [
                { date: '2024-01-02', mood: 'happy', intensity: 8 },
                { date: '2024-01-03', mood: 'happy', intensity: 7 },
                { date: '2024-01-04', mood: 'sad', intensity: 6 },
            ];

            const lastPeriodStart = '2024-01-01';
            const cycleLength = 28;

            const moodPatterns = analyzeMoodPatterns(moodLogs, lastPeriodStart, cycleLength);

            expect(moodPatterns.menstrual).toBeDefined();
            expect(moodPatterns.menstrual.happy).toBeDefined();
            expect(moodPatterns.menstrual.happy.count).toBe(2);
            expect(moodPatterns.menstrual.happy.avgIntensity).toBe(7.5);
        });

        it('should calculate percentages correctly', () => {
            const moodLogs = [
                { date: '2024-01-02', mood: 'happy', intensity: 8 },
                { date: '2024-01-03', mood: 'sad', intensity: 6 },
            ];

            const moodPatterns = analyzeMoodPatterns(moodLogs, '2024-01-01', 28);

            expect(moodPatterns.menstrual.happy.percentage).toBe(50);
            expect(moodPatterns.menstrual.sad.percentage).toBe(50);
        });
    });

    describe('detectIrregularities', () => {
        it('should detect irregular cycles', () => {
            const history = [
                { length: 25 },
                { length: 35 },
                { length: 28 },
                { length: 40 },
            ];

            const { irregularities } = detectIrregularities(history, [], []);

            expect(irregularities).toBeDefined();
            expect(irregularities.length).toBeGreaterThan(0);
            expect(irregularities[0].type).toBe('irregular_cycles');
        });

        it('should detect long cycles', () => {
            const history = [
                { length: 38 },
                { length: 40 },
                { length: 37 },
            ];

            const { irregularities } = detectIrregularities(history, [], []);

            const longCycleIssue = irregularities.find(i => i.type === 'long_cycles');
            expect(longCycleIssue).toBeDefined();
        });

        it('should detect severe symptoms', () => {
            const symptomLogs = [
                { date: '2024-01-01', symptoms: [{ id: 'cramps', severity: 9 }] },
                { date: '2024-01-02', symptoms: [{ id: 'cramps', severity: 10 }] },
                { date: '2024-01-03', symptoms: [{ id: 'cramps', severity: 8 }] },
            ];

            const { healthAlerts } = detectIrregularities([], symptomLogs, []);

            expect(healthAlerts.length).toBeGreaterThan(0);
            expect(healthAlerts[0].type).toBe('severe_symptoms');
        });

        it('should detect persistent negative moods', () => {
            const moodLogs = Array(15).fill(null).map((_, i) => ({
                date: `2024-01-${String(i + 1).padStart(2, '0')}`,
                mood: 'sad',
                intensity: 8
            }));

            const { healthAlerts } = detectIrregularities([], [], moodLogs);

            const moodAlert = healthAlerts.find(a => a.type === 'persistent_negative_mood');
            expect(moodAlert).toBeDefined();
        });

        it('should not flag normal patterns', () => {
            const history = [
                { length: 28 },
                { length: 29 },
                { length: 27 },
                { length: 28 },
            ];

            const { irregularities, healthAlerts } = detectIrregularities(history, [], []);

            expect(irregularities).toHaveLength(0);
            expect(healthAlerts).toHaveLength(0);
        });
    });
});
