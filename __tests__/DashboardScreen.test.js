import React from 'react';
import { render } from '@testing-library/react-native';
import DashboardScreen from '../src/screens/DashboardScreen';
import { useCycleStore } from '../src/store/useCycleStore';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () =>
    require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

// Mock dependencies
jest.mock('lucide-react-native', () => ({
    Droplets: () => 'Icon',
    Calendar: () => 'Icon',
    Thermometer: () => 'Icon',
    Flower: () => 'Icon',
    Zap: () => 'Icon',
    Utensils: () => 'Icon',
    Activity: () => 'Icon',
    Baby: () => 'Icon',
    Timer: () => 'Icon',
    Heart: () => 'Icon',
    Target: () => 'Icon',
    Plus: () => 'Icon',
    ChevronRight: () => 'Icon',
    Menu: () => 'Icon',
}));

jest.mock('../src/utils/haptics', () => ({
    triggerHaptic: jest.fn(),
}));

jest.mock('../src/utils/cycleSyncing', () => ({
    getPhaseData: () => ({
        label: 'Follicular Phase',
        longDesc: 'Test description',
        hormones: { estrogen: 'Rising', progesterone: 'Low' },
        commonExperiences: ['Energy increase', 'Better mood'],
    }),
}));

jest.mock('../src/components/CycleRing', () => 'CycleRing');
jest.mock('../src/components/HormoneChart', () => 'HormoneChart');
jest.mock('../src/components/EnhancedLoggingModal', () => 'EnhancedLoggingModal');

// Mock Store
jest.mock('../src/store/useCycleStore');

describe('DashboardScreen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders correctly with basic cycle data', () => {
        useCycleStore.mockReturnValue({
            lastPeriodStart: new Date('2024-01-01'),
            cycleLength: 28,
            periodDuration: 5,
            appMode: 'PERIOD',
        });

        const { getByText, getAllByText } = render(<DashboardScreen />);

        // Check for header
        expect(getByText('Your current cycle')).toBeTruthy();

        // Check for phase information (appears multiple times)
        const phaseTexts = getAllByText(/follicular phase/i);
        expect(phaseTexts.length).toBeGreaterThan(0);

        // Check for hormone information
        expect(getByText('Rising')).toBeTruthy(); // Estrogen
        expect(getByText('Low')).toBeTruthy(); // Progesterone

        // Check for common experiences
        expect(getByText('Energy increase')).toBeTruthy();
        expect(getByText('Better mood')).toBeTruthy();
    });

    it('displays mode selector with current mode', () => {
        useCycleStore.mockReturnValue({
            lastPeriodStart: new Date('2024-01-01'),
            cycleLength: 28,
            periodDuration: 5,
            appMode: 'TTC',
        });

        const { getByText } = render(<DashboardScreen />);

        // Check mode is displayed
        expect(getByText('Mode: TTC')).toBeTruthy();
    });

    it('shows logging button', () => {
        useCycleStore.mockReturnValue({
            lastPeriodStart: new Date('2024-01-01'),
            cycleLength: 28,
            periodDuration: 5,
            appMode: 'PERIOD',
        });

        const { getByText } = render(<DashboardScreen />);

        // Check for logging prompt
        expect(getByText('How do you feel today?')).toBeTruthy();
    });
});
