import * as Notifications from 'expo-notifications';
import { subDays } from 'date-fns';

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});

export async function requestNotificationPermissions() {
    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
}

export async function schedulePeriodRemainder(nextPeriodDate) {
    await Notifications.cancelAllScheduledNotificationsAsync();

    // 2 days before
    const twoDaysBefore = subDays(nextPeriodDate, 2);
    if (twoDaysBefore > new Date()) {
        await Notifications.scheduleNotificationAsync({
            content: {
                title: "Upcoming Period 🌸",
                body: "Your period is expected to start in 2 days. Time for some self-care!",
            },
            trigger: twoDaysBefore,
        });
    }

    // Day of
    if (nextPeriodDate > new Date()) {
        await Notifications.scheduleNotificationAsync({
            content: {
                title: "Period Today 🌸",
                body: "Your period starts today. Don't forget to stay hydrated!",
            },
            trigger: nextPeriodDate,
        });
    }
}
