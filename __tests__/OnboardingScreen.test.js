import React from 'react';
import { View } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import OnboardingScreen from '../src/screens/OnboardingScreen';

// Mock dependencies
jest.mock('lucide-react-native', () => ({
    ChevronLeft: () => 'ChevronLeft',
    ChevronRight: () => 'ChevronRight',
    Calendar: () => 'CalendarIcon',
    Hash: () => 'HashIcon',
    X: () => 'XIcon',
    Heart: () => 'Heart',
    Baby: () => 'Baby',
    Activity: () => 'Activity',
    Check: () => 'Check',
    CheckCircle2: () => 'CheckCircle2',
}));

jest.mock('react-native-calendars', () => ({
    Calendar: () => 'CalendarComponent',
}));

jest.mock('expo-linear-gradient', () => ({
    LinearGradient: ({ children }) => <View>{children}</View>,
}));

jest.mock('expo-haptics', () => ({
    selectionAsync: jest.fn(),
    impactAsync: jest.fn(),
}));

jest.mock('../src/store/useCycleStore', () => ({
    useCycleStore: (selector) => selector({ setOnboardingData: jest.fn() }),
}));

describe('OnboardingScreen', () => {
    it('renders the goal selection screen initially', () => {
        const { getByText } = render(<OnboardingScreen />);

        // Check for the first step (goal selection)
        expect(getByText('What brings you here?')).toBeTruthy();
        expect(getByText('Track my period')).toBeTruthy();
        expect(getByText('Try to conceive')).toBeTruthy();
        expect(getByText('Track pregnancy')).toBeTruthy();
    });
});
