import { renderHook, act } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCycleStore } from '../src/store/useCycleStore';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () =>
    require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

describe('useCycleStore', () => {
    beforeEach(async () => {
        // Clear AsyncStorage and reset store before each test
        await AsyncStorage.clear();
        const { result } = renderHook(() => useCycleStore());
        act(() => {
            result.current.resetData();
        });
    });

    describe('Initial State', () => {
        it('should have correct initial values', () => {
            const { result } = renderHook(() => useCycleStore());

            expect(result.current.lastPeriodStart).toBeNull();
            expect(result.current.cycleLength).toBe(28);
            expect(result.current.periodDuration).toBe(5);
            expect(result.current.onboarded).toBe(false);
            expect(result.current.appMode).toBe('PERIOD');
            expect(result.current.history).toEqual([]);
        });

        it('should initialize with empty arrays for logs', () => {
            const { result } = renderHook(() => useCycleStore());

            expect(result.current.symptomLogs).toEqual([]);
            expect(result.current.moodLogs).toEqual([]);
            expect(result.current.bbtLogs).toEqual([]);
            expect(result.current.mucusLogs).toEqual([]);
        });
    });

    describe('Onboarding', () => {
        it('should set onboarding data correctly', () => {
            const { result } = renderHook(() => useCycleStore());

            const onboardingData = {
                lastPeriodStart: new Date('2024-01-01'),
                cycleLength: 30,
                periodDuration: 6,
                healthConditions: ['PCOS'],
                ttcDuration: '1-3 months',
                appMode: 'TTC',
            };

            act(() => {
                result.current.setOnboardingData(onboardingData);
            });

            expect(result.current.lastPeriodStart).toEqual(onboardingData.lastPeriodStart);
            expect(result.current.cycleLength).toBe(30);
            expect(result.current.periodDuration).toBe(6);
            expect(result.current.healthConditions).toEqual(['PCOS']);
            expect(result.current.ttcDuration).toBe('1-3 months');
            expect(result.current.appMode).toBe('TTC');
            expect(result.current.onboarded).toBe(true);
        });
    });

    describe('Period Logging', () => {
        it('should log period start date', () => {
            const { result } = renderHook(() => useCycleStore());

            const periodDate = new Date('2024-01-15');

            act(() => {
                result.current.logPeriodStart(periodDate);
            });

            expect(result.current.lastPeriodStart).toEqual(periodDate);
            expect(result.current.history).toHaveLength(1);
            expect(result.current.history[0]).toEqual({
                start: periodDate,
                symptoms: []
            });
        });

        it('should add multiple periods to history', () => {
            const { result } = renderHook(() => useCycleStore());

            act(() => {
                result.current.logPeriodStart(new Date('2024-01-01'));
                result.current.logPeriodStart(new Date('2024-02-01'));
            });

            expect(result.current.history).toHaveLength(2);
        });
    });

    describe('Symptom Logging', () => {
        it('should add symptom log for a date', () => {
            const { result } = renderHook(() => useCycleStore());

            const symptoms = [
                { id: 'cramps', severity: 7 },
                { id: 'bloating', severity: 5 }
            ];

            act(() => {
                result.current.addSymptomLog('2024-01-15', symptoms);
            });

            expect(result.current.symptomLogs).toHaveLength(1);
            expect(result.current.symptomLogs[0]).toEqual({
                date: '2024-01-15',
                symptoms
            });
        });

        it('should replace symptom log for same date', () => {
            const { result } = renderHook(() => useCycleStore());

            act(() => {
                result.current.addSymptomLog('2024-01-15', [{ id: 'cramps', severity: 5 }]);
                result.current.addSymptomLog('2024-01-15', [{ id: 'cramps', severity: 8 }]);
            });

            expect(result.current.symptomLogs).toHaveLength(1);
            expect(result.current.symptomLogs[0].symptoms[0].severity).toBe(8);
        });
    });

    describe('Mood Logging', () => {
        it('should add mood log', () => {
            const { result } = renderHook(() => useCycleStore());

            act(() => {
                result.current.addMoodLog('2024-01-15', 'happy', 8, 'Feeling great!');
            });

            expect(result.current.moodLogs).toHaveLength(1);
            expect(result.current.moodLogs[0]).toEqual({
                date: '2024-01-15',
                mood: 'happy',
                intensity: 8,
                notes: 'Feeling great!'
            });
        });

        it('should replace mood log for same date', () => {
            const { result } = renderHook(() => useCycleStore());

            act(() => {
                result.current.addMoodLog('2024-01-15', 'happy', 5);
                result.current.addMoodLog('2024-01-15', 'sad', 7);
            });

            expect(result.current.moodLogs).toHaveLength(1);
            expect(result.current.moodLogs[0].mood).toBe('sad');
        });
    });

    describe('BBT Logging', () => {
        it('should add BBT log', () => {
            const { result } = renderHook(() => useCycleStore());

            act(() => {
                result.current.addBBTLog('2024-01-15', 97.5, 'Morning reading');
            });

            expect(result.current.bbtLogs).toHaveLength(1);
            expect(result.current.bbtLogs[0]).toEqual({
                date: '2024-01-15',
                temp: 97.5,
                notes: 'Morning reading'
            });
        });

        it('should sort BBT logs by date', () => {
            const { result } = renderHook(() => useCycleStore());

            act(() => {
                result.current.addBBTLog('2024-01-20', 97.8);
                result.current.addBBTLog('2024-01-15', 97.5);
                result.current.addBBTLog('2024-01-18', 97.6);
            });

            expect(result.current.bbtLogs[0].date).toBe('2024-01-15');
            expect(result.current.bbtLogs[1].date).toBe('2024-01-18');
            expect(result.current.bbtLogs[2].date).toBe('2024-01-20');
        });
    });

    describe('Water Intake Logging', () => {
        it('should add water intake', () => {
            const { result } = renderHook(() => useCycleStore());

            act(() => {
                result.current.addWaterIntake('2024-01-15', 8);
            });

            expect(result.current.nutritionLogs).toHaveLength(1);
            expect(result.current.nutritionLogs[0].waterIntake).toBe(8);
        });

        it('should preserve existing nutrition data when updating water', () => {
            const { result } = renderHook(() => useCycleStore());

            // First set some nutrition data
            act(() => {
                result.current.nutritionLogs.push({
                    date: '2024-01-15',
                    waterIntake: 5,
                    appetite: 7,
                    cravings: ['chocolate']
                });
            });

            // Then update water intake
            act(() => {
                result.current.addWaterIntake('2024-01-15', 10);
            });

            expect(result.current.nutritionLogs).toHaveLength(1);
            expect(result.current.nutritionLogs[0].waterIntake).toBe(10);
            expect(result.current.nutritionLogs[0].cravings).toEqual(['chocolate']);
        });
    });

    describe('Settings', () => {
        it('should update settings', () => {
            const { result } = renderHook(() => useCycleStore());

            act(() => {
                result.current.updateSettings({
                    requireAuth: false,
                    theme: 'dark'
                });
            });

            expect(result.current.settings.requireAuth).toBe(false);
            expect(result.current.settings.theme).toBe('dark');
        });

        it('should preserve other settings when updating', () => {
            const { result } = renderHook(() => useCycleStore());

            const initialLanguage = result.current.settings.language;

            act(() => {
                result.current.updateSettings({ theme: 'dark' });
            });

            expect(result.current.settings.language).toBe(initialLanguage);
        });
    });

    describe('Goals', () => {
        it('should add a goal', () => {
            const { result } = renderHook(() => useCycleStore());

            const goal = {
                type: 'logging',
                target: 30,
                progress: 0
            };

            act(() => {
                result.current.addGoal(goal);
            });

            expect(result.current.goals).toHaveLength(1);
            expect(result.current.goals[0]).toMatchObject(goal);
            expect(result.current.goals[0].id).toBeDefined();
        });

        it('should update a goal', () => {
            const { result } = renderHook(() => useCycleStore());

            let goalId;

            act(() => {
                result.current.addGoal({ type: 'logging', target: 30, progress: 0 });
                goalId = result.current.goals[0].id;
            });

            act(() => {
                result.current.updateGoal(goalId, { progress: 15 });
            });

            expect(result.current.goals[0].progress).toBe(15);
        });
    });

    describe('Achievements', () => {
        it('should increment log streak', () => {
            const { result } = renderHook(() => useCycleStore());

            act(() => {
                result.current.incrementLogStreak();
            });

            expect(result.current.achievements.logStreak).toBe(1);
            expect(result.current.achievements.totalLogs).toBe(1);
        });

        it('should update longest streak', () => {
            const { result } = renderHook(() => useCycleStore());

            act(() => {
                result.current.incrementLogStreak();
                result.current.incrementLogStreak();
                result.current.incrementLogStreak();
            });

            expect(result.current.achievements.logStreak).toBe(3);
            expect(result.current.achievements.longestStreak).toBe(3);
        });
    });

    describe('Data Management', () => {
        it('should export all data', () => {
            const { result } = renderHook(() => useCycleStore());

            act(() => {
                result.current.setOnboardingData({
                    lastPeriodStart: new Date('2024-01-01'),
                    cycleLength: 28,
                    periodDuration: 5
                });
                result.current.addSymptomLog('2024-01-15', [{ id: 'cramps', severity: 5 }]);
            });

            const exportedData = result.current.exportData();

            expect(exportedData.onboarded).toBe(true);
            expect(exportedData.symptomLogs).toHaveLength(1);
        });

        it('should reset all data', () => {
            const { result } = renderHook(() => useCycleStore());

            act(() => {
                result.current.setOnboardingData({
                    lastPeriodStart: new Date('2024-01-01'),
                    cycleLength: 28,
                    periodDuration: 5
                });
                result.current.addSymptomLog('2024-01-15', [{ id: 'cramps', severity: 5 }]);
            });

            act(() => {
                result.current.resetData();
            });

            expect(result.current.onboarded).toBe(false);
            expect(result.current.lastPeriodStart).toBeNull();
            expect(result.current.symptomLogs).toEqual([]);
            expect(result.current.history).toEqual([]);
        });
    });

    describe('App Mode', () => {
        it('should change app mode', () => {
            const { result } = renderHook(() => useCycleStore());

            act(() => {
                result.current.setAppMode('TTC');
            });

            expect(result.current.appMode).toBe('TTC');
        });
    });
});
