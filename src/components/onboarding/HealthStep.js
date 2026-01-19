import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Check } from 'lucide-react-native';

const CONDITIONS = [
    "Endometriosis",
    "PCOS",
    "Menopause",
    "Hypothyroidism",
    "Hyperthyroidism",
    "Fibroids",
    "Anemia",
    "Bleeding disorder",
    "IBS / IBD",
    "Diabetes",
    "High blood pressure",
    "Recurrent infections",
    "Cancer"
];

export default function HealthStep({ selected = [], onToggle }) {

    const isNone = selected.length === 0;

    return (
        <ScrollView className="flex-1 mt-4" showsVerticalScrollIndicator={false}>
            <Text className="text-gray-500 dark:text-gray-400 mb-4 text-sm">
                Select all that apply. This helps us personalize your insights.
            </Text>

            <View className="flex-row flex-wrap gap-3">
                {CONDITIONS.map((cond) => {
                    const isActive = selected.includes(cond);
                    return (
                        <TouchableOpacity
                            key={cond}
                            activeOpacity={0.7}
                            onPress={() => onToggle(cond)}
                            className={`px-5 py-3 rounded-full border shadow-sm flex-row items-center ${isActive ? 'bg-primary border-primary' : 'bg-white dark:bg-white/5 border-gray-200 dark:border-white/10'}`}
                        >
                            <Text className={`font-medium text-base ${isActive ? 'text-white' : 'text-gray-800 dark:text-gray-200'}`}>
                                {cond}
                            </Text>
                            {isActive && <Check size={16} color="white" style={{ marginLeft: 8 }} strokeWidth={3} />}
                        </TouchableOpacity>
                    );
                })}
            </View>

            <TouchableOpacity
                onPress={() => isNone ? {} : onToggle('NONE')} // Specialized logic handled in parent usually, but here we can just clear
                className="mt-8 self-center"
            >
                <Text className="text-gray-400 dark:text-gray-600 underline">
                    I don't have any of these conditions
                </Text>
            </TouchableOpacity>

            <View className="h-24" />
        </ScrollView>
    );
}
