import React, { useState } from 'react';
import { View, TouchableOpacity, Text, LayoutAnimation, Platform, UIManager } from 'react-native';
import { useCycleStore } from '../store/useCycleStore';
import OnboardingLayout from '../components/onboarding/OnboardingLayout';
import GoalStep from '../components/onboarding/GoalStep';
import CycleDurationStep from '../components/onboarding/CycleDurationStep';
import LastPeriodStep from '../components/onboarding/LastPeriodStep';
import HealthStep from '../components/onboarding/HealthStep';
import TtcStep from '../components/onboarding/TTCStep';

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function OnboardingScreen() {
    const [step, setStep] = useState(0);
    const setOnboardingData = useCycleStore((state) => state.setOnboardingData);

    // Data State
    const [goal, setGoal] = useState('PERIOD'); // 'PERIOD', 'TTC', 'PREGNANCY'
    const [cycleLength, setCycleLength] = useState(28);
    const [periodDuration, setPeriodDuration] = useState(5);
    const [lastPeriodStart, setLastPeriodStart] = useState(new Date().toISOString().split('T')[0]);
    const [healthConditions, setHealthConditions] = useState([]);
    const [ttcDuration, setTtcDuration] = useState(null);

    // Dynamic Step Logic
    // If Goal is TTC, we have an extra step at the end.
    const steps = [
        { id: 'goal' },
        { id: 'cycle' },
        { id: 'period' },
        { id: 'lastPeriod' },
        { id: 'health' },
        ...(goal === 'TTC' ? [{ id: 'ttc' }] : [])
    ];

    const currentStepId = steps[step]?.id;
    const isLastStep = step === steps.length - 1;

    const nextStep = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setStep(s => s + 1);
    };

    const prevStep = () => {
        if (step > 0) {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            setStep(s => s - 1);
        }
    };

    const handleFinish = () => {
        setOnboardingData({
            appMode: goal,
            lastPeriodStart: new Date(lastPeriodStart),
            cycleLength,
            periodDuration,
            healthConditions,
            ttcDuration
        });
    };

    const handleHealthToggle = (condition) => {
        if (condition === 'NONE') {
            setHealthConditions([]);
            return;
        }
        if (healthConditions.includes(condition)) {
            setHealthConditions(healthConditions.filter(c => c !== condition));
        } else {
            setHealthConditions([...healthConditions, condition]);
        }
    };

    // Render Logic
    const getStepContent = () => {
        switch (currentStepId) {
            case 'goal':
                return {
                    title: "What brings you here?",
                    subtitle: "Select your main goal so we can tailor the app for you.",
                    component: <GoalStep selected={goal} onSelect={setGoal} />
                };
            case 'cycle':
                return {
                    title: "Cycle Length",
                    subtitle: "The number of days between the start of one period and the next.",
                    component: <CycleDurationStep value={cycleLength} onChange={setCycleLength} min={20} max={60} unit="days" />
                };
            case 'period':
                return {
                    title: "Period Duration",
                    subtitle: "How many days does your bleeding usually last?",
                    component: <CycleDurationStep value={periodDuration} onChange={setPeriodDuration} min={2} max={10} unit="days" />
                };
            case 'lastPeriod':
                return {
                    title: "Last Period",
                    subtitle: "When did your last period start? If you don't remember, estimate.",
                    component: <LastPeriodStep date={lastPeriodStart} onChange={setLastPeriodStart} />
                };
            case 'health':
                return {
                    title: "Health Conditions",
                    subtitle: "", // Subtitle handled in component nicely
                    component: <HealthStep selected={healthConditions} onToggle={handleHealthToggle} />
                };
            case 'ttc':
                return {
                    title: "Trying to Conceive",
                    subtitle: "",
                    component: <TtcStep selected={ttcDuration} onSelect={setTtcDuration} />
                };
            default:
                return { title: "", component: null };
        }
    };

    const { title, subtitle, component } = getStepContent();

    return (
        <OnboardingLayout
            step={step}
            totalSteps={steps.length}
            title={title}
            subtitle={subtitle}
            onBack={prevStep}
            showBack={step > 0}
        >
            <View className="flex-1 justify-center">
                {component}
            </View>

            <View className="pb-6 pt-2">
                <TouchableOpacity
                    onPress={isLastStep ? handleFinish : nextStep}
                    activeOpacity={0.8}
                    className="w-full bg-primary py-5 rounded-full items-center shadow-lg shadow-primary/40"
                >
                    <Text className="text-white font-bold text-lg tracking-wide">
                        {isLastStep ? "Start Tracking" : "Continue"}
                    </Text>
                </TouchableOpacity>
            </View>
        </OnboardingLayout>
    );
}
