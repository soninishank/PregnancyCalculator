import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

const DURATIONS = [
    "Not trying quite yet",
    "Less than 1 month",
    "1-3 months",
    "4-6 months",
    "7-9 months",
    "10-12 months",
    "More than 1 year",
    "More than 2 years"
];

export default function TtcStep({ selected, onSelect }) {
    return (
        <ScrollView className="flex-1 mt-4" showsVerticalScrollIndicator={false}>
            <Text className="text-gray-500 dark:text-gray-400 mb-6 text-sm">
                This helps us estimate your current fertility status.
            </Text>

            <View className="gap-3">
                {DURATIONS.map((dur) => {
                    const isActive = selected === dur;
                    return (
                        <TouchableOpacity
                            key={dur}
                            activeOpacity={0.8}
                            onPress={() => onSelect(dur)}
                            className={`w-full py-5 px-6 rounded-2xl border flex-row items-center justify-between shadow-sm ${isActive ? 'bg-primary border-primary' : 'bg-white dark:bg-white/5 border-gray-100 dark:border-white/10'}`}
                        >
                            <Text className={`font-semibold text-lg ${isActive ? 'text-white' : 'text-gray-800 dark:text-gray-200'}`}>
                                {dur}
                            </Text>
                            {isActive && <View className="w-3 h-3 bg-white rounded-full" />}
                        </TouchableOpacity>
                    )
                })}
            </View>
            <View className="h-20" />
        </ScrollView>
    )
}
