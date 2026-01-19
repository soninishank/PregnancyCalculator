import React from 'react';
import { View, TouchableOpacity, Text, Dimensions, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function OnboardingLayout({
    children,
    title,
    subtitle,
    step,
    totalSteps,
    onBack,
    showBack = true
}) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const progress = ((step + 1) / totalSteps) * 100;

    return (
        <SafeAreaView className="flex-1 bg-white dark:bg-[#121212]">
            {/* Progress Bar */}
            <View className="h-1 bg-gray-100 dark:bg-white/10 w-full absolute top-0 z-10">
                <View
                    className="h-full bg-primary"
                    style={{ width: `${progress}%` }}
                />
            </View>

            {/* Main Container */}
            <View className="flex-1 px-6 pt-4">

                {/* Navigation Header */}
                <View className="flex-row items-center justify-between mb-8 h-12">
                    {showBack ? (
                        <TouchableOpacity
                            onPress={onBack}
                            className="w-10 h-10 items-center justify-center rounded-full bg-gray-50 dark:bg-white/10 active:bg-gray-100"
                        >
                            <ChevronLeft size={24} color={isDark ? '#FFF' : '#1F2937'} />
                        </TouchableOpacity>
                    ) : <View className="w-10" />}

                    <View className="bg-gray-50 dark:bg-white/5 px-3 py-1 rounded-full">
                        <Text className="text-gray-500 dark:text-gray-400 font-semibold text-xs tracking-widest">
                            STEP {step + 1}
                        </Text>
                    </View>
                </View>

                {/* Text Header */}
                <View className="mb-8">
                    <Text className="text-3xl font-bold text-gray-900 dark:text-white mb-3 leading-tight">
                        {title}
                    </Text>
                    {subtitle && (
                        <Text className="text-base text-gray-500 dark:text-gray-400 leading-6">
                            {subtitle}
                        </Text>
                    )}
                </View>

                {/* Content Area */}
                <View className="flex-1">
                    {children}
                </View>
            </View>
        </SafeAreaView>
    );
}
