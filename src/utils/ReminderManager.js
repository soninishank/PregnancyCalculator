import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { format, addDays, differenceInDays, parseISO } from 'date-fns';

// Configure notification behavior
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: true,
    }),
});

/**
 * Reminder Manager for Women's Health Tracker
 * Handles all notification scheduling and management
 */

// ==================== PERMISSION HANDLING ====================

export const requestPermissions = async () => {
    if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
            name: 'default',
            importance: Notifications.AndroidImportance.MAX,
            vibrationPattern: [0, 250, 250, 250],
            lightColor: '#FF8E9E',
        });
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
    }

    return finalStatus === 'granted';
};

// ==================== PERIOD PREDICTIONS ====================

export const schedulePeriodReminders = async (periodPredictions, settings) => {
    if (!settings.notificationsEnabled || !settings.reminders.periodReminder) return;

    // Cancel existing period reminders
    await cancelRemindersByType('period');

    for (const prediction of periodPredictions.slice(0, 6)) {
        const periodDate = parseISO(prediction.date);
        const today = new Date();
        const daysUntil = differenceInDays(periodDate, today);

        if (daysUntil < 0) continue; // Skip past predictions

        // 3 days before
        if (daysUntil >= 3) {
            await scheduleNotification({
                title: '🩸 Period Coming Soon',
                body: `Your period is expected in 3 days (${format(periodDate, 'MMM dd')})`,
                trigger: { seconds: (daysUntil - 3) * 86400 },
                data: { type: 'period', subtype: '3-days' }
            });
        }

        // 1 day before
        if (daysUntil >= 1) {
            await scheduleNotification({
                title: '🩸 Period Tomorrow',
                body: `Your period is expected tomorrow. Are you prepared?`,
                trigger: { seconds: (daysUntil - 1) * 86400 },
                data: { type: 'period', subtype: '1-day' }
            });
        }

        // Day of
        await scheduleNotification({
            title: '🩸 Period Expected Today',
            body: `Your period is expected today. Don't forget to log when it starts!`,
            trigger: { seconds: daysUntil * 86400 },
            data: { type: 'period', subtype: 'today' }
        });
    }
};

// ==================== OVULATION REMINDERS ====================

export const scheduleOvulationReminders = async (fertileWindows, settings) => {
    if (!settings.notificationsEnabled || !settings.reminders.ovulationReminder) return;

    await cancelRemindersByType('ovulation');

    for (const window of fertileWindows.slice(0, 3)) {
        const startDate = parseISO(window.start);
        const peakDate = parseISO(window.peak);
        const today = new Date();

        const daysUntilStart = differenceInDays(startDate, today);
        const daysUntilPeak = differenceInDays(peakDate, today);

        if (daysUntilStart < 0) continue;

        // Fertile window starts
        await scheduleNotification({
            title: '💚 Fertile Window Begins',
            body: `Your fertile window starts today! This is the best time to conceive.`,
            trigger: { seconds: daysUntilStart * 86400, hour: 9, minute: 0 },
            data: { type: 'ovulation', subtype: 'window-start' }
        });

        // Peak fertility
        if (daysUntilPeak >= 0) {
            await scheduleNotification({
                title: '💚 Peak Fertility Today',
                body: `Today is your peak fertility day! Conception probability is highest.`,
                trigger: { seconds: daysUntilPeak * 86400, hour: 9, minute: 0 },
                data: { type: 'ovulation', subtype: 'peak' }
            });
        }
    }
};

// ==================== BBT REMINDERS ====================

export const scheduleBBTReminder = async (settings) => {
    if (!settings.notificationsEnabled || !settings.reminders.bbtReminder) return;

    await cancelRemindersByType('bbt');

    // Daily BBT reminder at user's wake-up time (default 7:00 AM)
    await Notifications.scheduleNotificationAsync({
        content: {
            title: '🌡️ Log Your BBT',
            body: 'Time to take your basal body temperature before getting out of bed!',
            data: { type: 'bbt' },
            sound: true,
        },
        trigger: {
            hour: 7,
            minute: 0,
            repeats: true,
        },
    });
};

// ==================== MEDICATION REMINDERS ====================

export const scheduleMedicationReminders = async (medications, settings) => {
    if (!settings.notificationsEnabled || !settings.reminders.medicationReminders.length) return;

    await cancelRemindersByType('medication');

    for (const med of medications) {
        const [hour, minute] = med.time.split(':').map(Number);

        await Notifications.scheduleNotificationAsync({
            content: {
                title: '💊 Medication Reminder',
                body: `Time to take ${med.name} (${med.dosage})`,
                data: { type: 'medication', medicationId: med.id },
                sound: true,
            },
            trigger: {
                hour,
                minute,
                repeats: true,
            },
        });
    }
};

// ==================== DAILY LOG REMINDER ====================

export const scheduleDailyLogReminder = async (settings) => {
    if (!settings.notificationsEnabled) return;

    await cancelRemindersByType('daily-log');

    // Evening reminder to log the day
    await Notifications.scheduleNotificationAsync({
        content: {
            title: '📝 Don\'t Forget to Log!',
            body: 'Take a moment to log how you\'re feeling today',
            data: { type: 'daily-log' },
            sound: true,
        },
        trigger: {
            hour: 20, // 8 PM
            minute: 0,
            repeats: true,
        },
    });
};

// ==================== PMS REMINDERS ====================

export const schedulePMSReminders = async (pmsOnsets, settings) => {
    if (!settings.notificationsEnabled) return;

    await cancelRemindersByType('pms');

    for (const pms of pmsOnsets.slice(0, 3)) {
        const pmsDate = parseISO(pms.date);
        const today = new Date();
        const daysUntil = differenceInDays(pmsDate, today);

        if (daysUntil < 0) continue;

        await scheduleNotification({
            title: '💭 PMS May Start Soon',
            body: 'Based on your patterns, PMS symptoms may begin in the next few days. Be kind to yourself!',
            trigger: { seconds: daysUntil * 86400, hour: 10, minute: 0 },
            data: { type: 'pms' }
        });
    }
};

// ==================== WATER INTAKE REMINDERS ====================

export const scheduleWaterReminders = async (settings) => {
    if (!settings.notificationsEnabled) return;

    await cancelRemindersByType('water');

    // Reminders every 2 hours during waking hours
    const reminderTimes = [9, 11, 13, 15, 17, 19];

    for (const hour of reminderTimes) {
        await Notifications.scheduleNotificationAsync({
            content: {
                title: '💧 Hydration Reminder',
                body: 'Time for a glass of water! Stay hydrated.',
                data: { type: 'water' },
                sound: false, // Gentle reminder
            },
            trigger: {
                hour,
                minute: 0,
                repeats: true,
            },
        });
    }
};

// ==================== APPOINTMENT REMINDERS ====================

export const scheduleAppointmentReminder = async (appointment) => {
    const appointmentDate = new Date(appointment.date);
    const today = new Date();
    const daysUntil = differenceInDays(appointmentDate, today);

    if (daysUntil < 0) return;

    // 1 day before
    if (daysUntil >= 1) {
        await scheduleNotification({
            title: '🏥 Appointment Tomorrow',
            body: `You have a ${appointment.type} appointment tomorrow at ${format(appointmentDate, 'h:mm a')}`,
            trigger: { seconds: (daysUntil - 1) * 86400, hour: 18, minute: 0 },
            data: { type: 'appointment', appointmentId: appointment.id }
        });
    }

    // 2 hours before
    const hoursUntil = differenceInDays(appointmentDate, today) * 24;
    if (hoursUntil >= 2) {
        await scheduleNotification({
            title: '🏥 Appointment in 2 Hours',
            body: `Your ${appointment.type} appointment is in 2 hours`,
            trigger: { date: new Date(appointmentDate.getTime() - 2 * 60 * 60 * 1000) },
            data: { type: 'appointment', appointmentId: appointment.id }
        });
    }
};

// ==================== PREGNANCY REMINDERS ====================

export const schedulePregnancyMilestone = async (pregnancyWeek, dueDate) => {
    // Weekly pregnancy updates
    await Notifications.scheduleNotificationAsync({
        content: {
            title: `🤰 Week ${pregnancyWeek + 1} Begins!`,
            body: 'Check out what\'s new with your baby this week',
            data: { type: 'pregnancy-milestone', week: pregnancyWeek + 1 },
            sound: true,
        },
        trigger: {
            weekday: 1, // Monday
            hour: 9,
            minute: 0,
            repeats: true,
        },
    });

    // Kick counting reminder (after week 28)
    if (pregnancyWeek >= 28) {
        await Notifications.scheduleNotificationAsync({
            content: {
                title: '👶 Don\'t Forget Kick Counts',
                body: 'Remember to count baby\'s kicks today',
                data: { type: 'kick-count' },
                sound: false,
            },
            trigger: {
                hour: 14, // 2 PM (after lunch when baby is often active)
                minute: 0,
                repeats: true,
            },
        });
    }
};

// ==================== HELPER FUNCTIONS ====================

const scheduleNotification = async ({ title, body, trigger, data }) => {
    try {
        return await Notifications.scheduleNotificationAsync({
            content: {
                title,
                body,
                data,
                sound: true,
            },
            trigger: trigger.date ? { date: trigger.date } :
                trigger.hour !== undefined ? { hour: trigger.hour, minute: trigger.minute, repeats: trigger.repeats } :
                    { seconds: trigger.seconds },
        });
    } catch (error) {
        console.error('Error scheduling notification:', error);
    }
};

const cancelRemindersByType = async (type) => {
    const scheduledNotifications = await Notifications.getAllScheduledNotificationsAsync();

    for (const notification of scheduledNotifications) {
        if (notification.content.data?.type === type) {
            await Notifications.cancelScheduledNotificationAsync(notification.identifier);
        }
    }
};

export const cancelAllReminders = async () => {
    await Notifications.cancelAllScheduledNotificationsAsync();
};

// ==================== MASTER UPDATE FUNCTION ====================

export const updateAllReminders = async (store, settings) => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    // Update all reminder types
    if (store.predictions.nextPeriods?.length) {
        await schedulePeriodReminders(store.predictions.nextPeriods, settings);
    }

    if (store.predictions.fertileWindows?.length && store.appMode === 'TTC') {
        await scheduleOvulationReminders(store.predictions.fertileWindows, settings);
    }

    if (store.predictions.pmsOnset?.length) {
        await schedulePMSReminders(store.predictions.pmsOnset, settings);
    }

    if (store.appMode === 'TTC') {
        await scheduleBBTReminder(settings);
    }

    if (settings.reminders.medicationReminders?.length) {
        await scheduleMedicationReminders(settings.reminders.medicationReminders, settings);
    }

    await scheduleDailyLogReminder(settings);

    if (store.appMode === 'PREGNANCY' && store.pregnancyWeek) {
        await schedulePregnancyMilestone(store.pregnancyWeek, store.dueDate);
    }
};

export default {
    requestPermissions,
    schedulePeriodReminders,
    scheduleOvulationReminders,
    scheduleBBTReminder,
    scheduleMedicationReminders,
    scheduleDailyLogReminder,
    schedulePMSReminders,
    scheduleWaterReminders,
    scheduleAppointmentReminder,
    schedulePregnancyMilestone,
    updateAllReminders,
    cancelAllReminders,
};
