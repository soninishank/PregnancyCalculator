import * as LocalAuthentication from 'expo-local-authentication';

export async function authenticate() {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    if (!hasHardware) return true; // Fail safe if no hardware

    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    if (!isEnrolled) return true;

    const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Unlock your cycle tracker',
        fallbackLabel: 'Use Passcode',
    });

    return result.success;
}
