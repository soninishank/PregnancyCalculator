import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useCycleStore = create(
    persist(
        (set, get) => ({
            // ==================== CORE CYCLE ====================
            lastPeriodStart: null,
            cycleLength: 28,
            periodDuration: 5,
            history: [], // Array of cycle objects
            onboarded: false,

            // ==================== APP MODE ====================
            // 'PERIOD' | 'TTC' | 'PREGNANCY'
            appMode: 'PERIOD',

            // ==================== PREGNANCY DATA ====================
            dueDate: null,
            conceptionDate: null,
            pregnancyWeek: 0,
            pregnancyLogs: [], // { date, kicks, contractions, weight, symptoms, notes, photos }

            // ==================== TTC/FERTILITY DATA ====================
            bbtLogs: [], // { date: string, temp: number, notes: string }
            mucusLogs: [], // { date: string, type: 'dry'|'sticky'|'creamy'|'eggwhite', photo?: string }
            ovulationTests: [], // { date: string, result: 'negative'|'positive', photo?: string }
            cervixLogs: [], // { date: string, position: 'low'|'medium'|'high', firmness: 'firm'|'medium'|'soft', opening: 'closed'|'slightly open'|'open' }
            ttcDuration: null, // 'Less than 1 month', '1-3 months', etc.
            ttcStartDate: null,

            // ==================== HEALTH CONDITIONS ====================
            healthConditions: [], // ['PCOS', 'Endometriosis', 'Thyroid', etc.]
            birthControlMethod: null, // 'pill', 'iud', 'condoms', 'none', etc.

            // ==================== DAILY LOGS ====================
            // Each entry: { date: 'YYYY-MM-DD', ...data }
            symptomLogs: [], // { date, symptoms: [{ id, severity: 1-10 }] }
            moodLogs: [], // { date, mood: string, intensity: 1-10, notes: string }
            sleepLogs: [], // { date, hours: number, quality: 1-10, disturbances: [] }
            exerciseLogs: [], // { date, type: string, duration: minutes, intensity: 1-10 }
            nutritionLogs: [], // { date, waterIntake: number, appetite: 1-10, cravings: [] }
            weightLogs: [], // { date, weight: number, unit: 'kg'|'lbs' }
            intimacyLogs: [], // { date, activity: boolean, protection: string, libido: 1-10 }
            dischargeLogs: [], // { date, color: string, consistency: string, amount: string }
            skinLogs: [], // { date, acne: 1-10, oiliness: 1-10, dryness: 1-10 }
            energyLogs: [], // { date, energy: 1-10, fatigue: 1-10 }
            painLogs: [], // { date, locations: [{ bodyPart, intensity: 1-10 }] }
            medicationLogs: [], // { date, medications: [{ name, dosage, time }] }
            customLogs: [], // { date, customSymptoms: [{ label, value }] }
            notesLogs: [], // { date, note: string, photos: [] }

            // ==================== PREDICTIONS & INSIGHTS ====================
            predictions: {
                nextPeriods: [], // Array of predicted period dates with confidence
                nextOvulations: [], // Array of predicted ovulation dates
                fertileWindows: [], // Array of fertile window ranges
                pmsOnset: [], // Predicted PMS start dates
                symptomForecasts: [], // Predicted symptoms for upcoming days
            },
            insights: {
                cyclePatterns: null, // Analyzed patterns
                symptomCorrelations: [], // Which symptoms appear together
                phaseSymptoms: {}, // Symptoms by cycle phase
                moodPatterns: {}, // Mood patterns analysis
                irregularities: [], // Detected irregularities
                healthAlerts: [], // Important health notifications
            },

            // ==================== GOALS & REMINDERS ====================
            goals: [], // { id, type, target, progress, completed }
            appointments: [], // { id, date, type, doctor, notes }
            reminders: {
                periodReminder: true,
                ovulationReminder: true,
                bbtReminder: true,
                medicationReminders: [],
                customReminders: [],
            },

            // ==================== SETTINGS & PREFERENCES ====================
            settings: {
                // Privacy
                requireAuth: true,
                autoLockMinutes: 5,
                disguiseMode: false,
                fakePin: null,

                // Tracking
                defaultSymptoms: [],
                quickLogEnabled: true,
                photoVaultEnabled: false,

                // Notifications
                notificationsEnabled: true,
                quietHoursStart: '22:00',
                quietHoursEnd: '08:00',

                // Appearance
                theme: 'auto', // 'light' | 'dark' | 'auto'
                language: 'en',

                // Data
                backupEnabled: false,
                anonymousAnalytics: false,
            },

            // ==================== PARTNER SHARING ====================
            partnerSharing: {
                enabled: false,
                partnerId: null,
                sharedData: [], // Array of data types to share
            },

            // ==================== GAMIFICATION ====================
            achievements: {
                logStreak: 0,
                longestStreak: 0,
                badges: [],
                totalLogs: 0,
            },

            // ==================== ACTIONS ====================

            // App Mode
            setAppMode: (mode) => set({ appMode: mode }),

            // Onboarding
            setOnboardingData: (data) => set({
                lastPeriodStart: data.lastPeriodStart,
                cycleLength: data.cycleLength,
                periodDuration: data.periodDuration,
                healthConditions: data.healthConditions || [],
                ttcDuration: data.ttcDuration || null,
                appMode: data.appMode || 'PERIOD',
                birthControlMethod: data.birthControlMethod || null,
                onboarded: true
            }),

            // Period Logging
            logPeriodStart: (date) => set((state) => ({
                lastPeriodStart: date,
                history: [...state.history, { start: date, symptoms: [] }]
            })),

            // Daily Logs
            addSymptomLog: (date, symptoms) => set((state) => {
                const filtered = state.symptomLogs.filter(log => log.date !== date);
                return { symptomLogs: [...filtered, { date, symptoms }] };
            }),

            addMoodLog: (date, mood, intensity, notes = '') => set((state) => {
                const filtered = state.moodLogs.filter(log => log.date !== date);
                return { moodLogs: [...filtered, { date, mood, intensity, notes }] };
            }),

            addSleepLog: (date, hours, quality, disturbances = []) => set((state) => {
                const filtered = state.sleepLogs.filter(log => log.date !== date);
                return { sleepLogs: [...filtered, { date, hours, quality, disturbances }] };
            }),

            addExerciseLog: (date, type, duration, intensity) => set((state) => ({
                exerciseLogs: [...state.exerciseLogs, { date, type, duration, intensity }]
            })),

            addWaterIntake: (date, amount) => set((state) => {
                const filtered = state.nutritionLogs.filter(log => log.date !== date);
                const existing = state.nutritionLogs.find(log => log.date === date);
                return {
                    nutritionLogs: [...filtered, {
                        date,
                        waterIntake: amount,
                        appetite: existing?.appetite,
                        cravings: existing?.cravings || []
                    }]
                };
            }),

            addWeightLog: (date, weight, unit = 'kg') => set((state) => ({
                weightLogs: [...state.weightLogs, { date, weight, unit }]
            })),

            // TTC Logs
            addBBTLog: (date, temp, notes = '') => set((state) => {
                const filtered = state.bbtLogs.filter(log => log.date !== date);
                return { bbtLogs: [...filtered, { date, temp, notes }].sort((a, b) => a.date.localeCompare(b.date)) };
            }),

            addMucusLog: (date, type, photo = null) => set((state) => {
                const filtered = state.mucusLogs.filter(log => log.date !== date);
                return { mucusLogs: [...filtered, { date, type, photo }] };
            }),

            addOvulationTest: (date, result, photo = null) => set((state) => ({
                ovulationTests: [...state.ovulationTests, { date, result, photo }]
            })),

            // Pregnancy Logs
            addPregnancyLog: (date, data) => set((state) => ({
                pregnancyLogs: [...state.pregnancyLogs, { date, ...data }]
            })),

            // Notes
            addNote: (date, note, photos = []) => set((state) => {
                const filtered = state.notesLogs.filter(log => log.date !== date);
                return { notesLogs: [...filtered, { date, note, photos }] };
            }),

            // Predictions
            updatePredictions: (predictions) => set((state) => ({
                predictions: { ...state.predictions, ...predictions }
            })),

            // Insights
            updateInsights: (insights) => set((state) => ({
                insights: { ...state.insights, ...insights }
            })),

            // Goals
            addGoal: (goal) => set((state) => ({
                goals: [...state.goals, { ...goal, id: Date.now() }]
            })),

            updateGoal: (id, updates) => set((state) => ({
                goals: state.goals.map(g => g.id === id ? { ...g, ...updates } : g)
            })),

            // Appointments
            addAppointment: (appointment) => set((state) => ({
                appointments: [...state.appointments, { ...appointment, id: Date.now() }]
            })),

            // Settings
            updateSettings: (settings) => set((state) => ({
                settings: { ...state.settings, ...settings }
            })),

            // Partner Sharing
            enablePartnerSharing: (partnerId, sharedData) => set({
                partnerSharing: { enabled: true, partnerId, sharedData }
            }),

            disablePartnerSharing: () => set({
                partnerSharing: { enabled: false, partnerId: null, sharedData: [] }
            }),

            // Achievements
            incrementLogStreak: () => set((state) => {
                const newStreak = state.achievements.logStreak + 1;
                return {
                    achievements: {
                        ...state.achievements,
                        logStreak: newStreak,
                        longestStreak: Math.max(newStreak, state.achievements.longestStreak),
                        totalLogs: state.achievements.totalLogs + 1,
                    }
                };
            }),

            addBadge: (badge) => set((state) => ({
                achievements: {
                    ...state.achievements,
                    badges: [...state.achievements.badges, badge]
                }
            })),

            // Data Export/Import
            exportData: () => {
                return get();
            },

            importData: (data) => set(data),

            // Reset
            resetData: () => set({
                lastPeriodStart: null,
                cycleLength: 28,
                periodDuration: 5,
                history: [],
                onboarded: false,
                appMode: 'PERIOD',
                dueDate: null,
                conceptionDate: null,
                pregnancyWeek: 0,
                pregnancyLogs: [],
                bbtLogs: [],
                mucusLogs: [],
                ovulationTests: [],
                cervixLogs: [],
                ttcDuration: null,
                ttcStartDate: null,
                healthConditions: [],
                birthControlMethod: null,
                symptomLogs: [],
                moodLogs: [],
                sleepLogs: [],
                exerciseLogs: [],
                nutritionLogs: [],
                weightLogs: [],
                intimacyLogs: [],
                dischargeLogs: [],
                skinLogs: [],
                energyLogs: [],
                painLogs: [],
                medicationLogs: [],
                customLogs: [],
                notesLogs: [],
                predictions: {
                    nextPeriods: [],
                    nextOvulations: [],
                    fertileWindows: [],
                    pmsOnset: [],
                    symptomForecasts: [],
                },
                insights: {
                    cyclePatterns: null,
                    symptomCorrelations: [],
                    phaseSymptoms: {},
                    moodPatterns: {},
                    irregularities: [],
                    healthAlerts: [],
                },
                goals: [],
                appointments: [],
                achievements: {
                    logStreak: 0,
                    longestStreak: 0,
                    badges: [],
                    totalLogs: 0,
                },
            })
        }),
        {
            name: 'cycle-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
