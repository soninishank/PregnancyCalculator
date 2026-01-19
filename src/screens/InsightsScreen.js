import React, { useMemo } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useCycleStore } from '../store/useCycleStore';
import { BarChart, LineChart } from 'react-native-chart-kit';
import { useColorScheme } from 'nativewind';
import { format, parseISO } from 'date-fns';
import { TrendingUp, Calendar, AlertCircle, Heart, Activity, Brain } from 'lucide-react-native';
import {
    predictNextPeriods,
    analyzeSymptomsByPhase,
    analyzeMoodPatterns,
    detectIrregularities,
    predictSymptomForecast
} from '../utils/AnalyticsEngine';

const screenWidth = Dimensions.get("window").width;

export default function InsightsScreen() {
    const {
        history,
        cycleLength,
        lastPeriodStart,
        periodDuration,
        symptomLogs,
        moodLogs,
        sleepLogs
    } = useCycleStore();

    const { colorScheme } = useColorScheme();
    const isDark = colorScheme === 'dark';

    // Generate predictions
    const periodPredictions = useMemo(() =>
        predictNextPeriods(lastPeriodStart, cycleLength, history, 6),
        [lastPeriodStart, cycleLength, history]
    );

    // Analyze symptoms by phase
    const symptomAnalysis = useMemo(() =>
        analyzeSymptomsByPhase(symptomLogs, lastPeriodStart, cycleLength),
        [symptomLogs, lastPeriodStart, cycleLength]
    );

    // Analyze mood patterns
    const moodAnalysis = useMemo(() =>
        analyzeMoodPatterns(moodLogs, lastPeriodStart, cycleLength),
        [moodLogs, lastPeriodStart, cycleLength]
    );

    // Detect irregularities
    const { irregularities, healthAlerts } = useMemo(() =>
        detectIrregularities(history, symptomLogs, moodLogs),
        [history, symptomLogs, moodLogs]
    );

    // 7-day symptom forecast
    const symptomForecast = useMemo(() =>
        predictSymptomForecast(symptomLogs, lastPeriodStart, cycleLength, 7),
        [symptomLogs, lastPeriodStart, cycleLength]
    );

    // Cycle length chart data
    const cycleChartData = {
        labels: history.length > 0
            ? history.slice(-6).map((_, i) => `C${history.length - 5 + i}`)
            : ["Avg", "Goal"],
        datasets: [{
            data: history.length > 0
                ? history.slice(-6).map(h => h.length || cycleLength)
                : [cycleLength, 28],
        }]
    };

    return (
        <SafeAreaView className="flex-1 bg-background dark:bg-slate-950">
            <ScrollView className="p-6 pt-12" showsVerticalScrollIndicator={false}>
                <Text className="text-3xl font-bold text-text dark:text-white mb-6">Insights & Predictions</Text>

                {/* Health Alerts */}
                {healthAlerts.length > 0 && (
                    <View className="mb-6">
                        {healthAlerts.map((alert, index) => (
                            <View
                                key={index}
                                className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded-2xl p-4 mb-3"
                            >
                                <View className="flex-row items-start">
                                    <AlertCircle size={20} color="#EF4444" className="mt-0.5" />
                                    <View className="flex-1 ml-3">
                                        <Text className="text-red-800 dark:text-red-200 font-bold mb-1">
                                            {alert.message}
                                        </Text>
                                        <Text className="text-red-700 dark:text-red-300 text-sm">
                                            {alert.recommendation}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        ))}
                    </View>
                )}

                {/* Period Predictions (Next 6 months) */}
                <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                    <View className="flex-row items-center justify-between mb-4">
                        <View className="flex-row items-center">
                            <Calendar size={20} color="#FF8E9E" />
                            <Text className="text-text dark:text-white text-lg font-bold ml-2">
                                Period Predictions
                            </Text>
                        </View>
                        <View className="bg-primary/10 px-3 py-1 rounded-full">
                            <Text className="text-primary text-xs font-bold">6 MONTHS</Text>
                        </View>
                    </View>

                    {periodPredictions.slice(0, 6).map((prediction, index) => (
                        <View
                            key={index}
                            className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-slate-800 last:border-0"
                        >
                            <View className="flex-1">
                                <Text className="text-text dark:text-white font-semibold">
                                    {format(parseISO(prediction.date), 'MMM dd, yyyy')}
                                </Text>
                                <Text className="text-gray-500 dark:text-gray-400 text-sm">
                                    Expected range: {format(parseISO(prediction.rangeStart), 'MMM dd')} - {format(parseISO(prediction.rangeEnd), 'MMM dd')}
                                </Text>
                            </View>
                            <View className={`px-3 py-1 rounded-full ${prediction.confidence === 'high' ? 'bg-green-500' :
                                    prediction.confidence === 'medium' ? 'bg-yellow-500' : 'bg-gray-400'
                                }`}>
                                <Text className="text-white text-xs font-bold uppercase">
                                    {prediction.confidence}
                                </Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* 7-Day Symptom Forecast */}
                {symptomForecast.length > 0 && (
                    <View className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-6 mb-6">
                        <View className="flex-row items-center mb-4">
                            <Brain size={24} color="white" />
                            <Text className="text-white text-lg font-bold ml-2">
                                7-Day Symptom Forecast
                            </Text>
                        </View>
                        <Text className="text-white/90 mb-4 text-sm">
                            Based on your historical patterns, here&apos;s what you might experience:
                        </Text>

                        {symptomForecast.slice(0, 3).map((day, index) => (
                            <View key={index} className="bg-white/20 rounded-2xl p-4 mb-3 last:mb-0">
                                <Text className="text-white font-bold mb-2">
                                    {format(parseISO(day.date), 'EEE, MMM dd')} - {day.phase}
                                </Text>
                                <View className="flex-row flex-wrap">
                                    {day.symptoms.slice(0, 3).map((symptom, idx) => (
                                        <View key={idx} className="bg-white/20 px-3 py-1 rounded-full mr-2 mb-2">
                                            <Text className="text-white text-xs">
                                                {symptom.id} ({Math.round(symptom.probability)}%)
                                            </Text>
                                        </View>
                                    ))}
                                </View>
                            </View>
                        ))}
                    </View>
                )}

                {/* Cycle Length History */}
                <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                    <View className="flex-row items-center mb-4">
                        <TrendingUp size={20} color="#FF8E9E" />
                        <Text className="text-text dark:text-white text-lg font-bold ml-2">
                            Cycle Length History
                        </Text>
                    </View>
                    <BarChart
                        data={cycleChartData}
                        width={screenWidth - 80}
                        height={220}
                        yAxisLabel=""
                        chartConfig={{
                            backgroundColor: isDark ? "#0f172a" : "#ffffff",
                            backgroundGradientFrom: isDark ? "#0f172a" : "#ffffff",
                            backgroundGradientTo: isDark ? "#0f172a" : "#ffffff",
                            decimalPlaces: 0,
                            color: (opacity = 1) => `rgba(255, 142, 158, ${opacity})`,
                            labelColor: (opacity = 1) => isDark ? `rgba(148, 163, 184, ${opacity})` : `rgba(74, 74, 74, ${opacity})`,
                            style: { borderRadius: 16 },
                        }}
                        verticalLabelRotation={0}
                        style={{
                            marginVertical: 8,
                            borderRadius: 16,
                        }}
                    />
                </View>

                {/* Symptom Patterns by Phase */}
                {Object.keys(symptomAnalysis).length > 0 && (
                    <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                        <View className="flex-row items-center mb-4">
                            <Activity size={20} color="#FF8E9E" />
                            <Text className="text-text dark:text-white text-lg font-bold ml-2">
                                Symptom Patterns by Phase
                            </Text>
                        </View>

                        {Object.entries(symptomAnalysis).map(([phase, symptoms]) => (
                            symptoms.length > 0 && (
                                <View key={phase} className="mb-4 last:mb-0">
                                    <Text className="text-text dark:text-white font-semibold capitalize mb-2">
                                        {phase} Phase
                                    </Text>
                                    <View className="flex-row flex-wrap">
                                        {symptoms.slice(0, 5).map((symptom, idx) => (
                                            <View
                                                key={idx}
                                                className="bg-primary/10 px-3 py-2 rounded-full mr-2 mb-2"
                                            >
                                                <Text className="text-primary text-sm">
                                                    {symptom.id} ({symptom.count}x)
                                                </Text>
                                            </View>
                                        ))}
                                    </View>
                                </View>
                            )
                        ))}
                    </View>
                )}

                {/* Mood Insights */}
                {Object.keys(moodAnalysis).length > 0 && (
                    <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                        <View className="flex-row items-center mb-4">
                            <Heart size={20} color="#FF8E9E" />
                            <Text className="text-text dark:text-white text-lg font-bold ml-2">
                                Mood Patterns
                            </Text>
                        </View>
                        <Text className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                            Your most common moods by cycle phase:
                        </Text>

                        {Object.entries(moodAnalysis).map(([phase, moods]) => {
                            const topMood = Object.entries(moods)
                                .sort((a, b) => b[1].count - a[1].count)[0];

                            if (!topMood) return null;

                            return (
                                <View
                                    key={phase}
                                    className="flex-row items-center justify-between py-2 mb-2"
                                >
                                    <Text className="text-text dark:text-white capitalize font-medium">
                                        {phase}
                                    </Text>
                                    <View className="flex-row items-center">
                                        <Text className="text-primary font-bold mr-2">
                                            {topMood[0]}
                                        </Text>
                                        <Text className="text-gray-500 dark:text-gray-400 text-sm">
                                            ({Math.round(topMood[1].percentage)}%)
                                        </Text>
                                    </View>
                                </View>
                            );
                        })}
                    </View>
                )}

                {/* Stats Summary */}
                <View className="flex-row justify-between mb-6">
                    <View className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-gray-200 dark:border-slate-800 w-[48%]">
                        <Text className="text-gray-500 dark:text-gray-400 text-xs font-bold uppercase mb-1">
                            Average Cycle
                        </Text>
                        <Text className="text-2xl font-black text-primary">{cycleLength} Days</Text>
                    </View>
                    <View className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-gray-200 dark:border-slate-800 w-[48%]">
                        <Text className="text-gray-500 dark:text-gray-400 text-xs font-bold uppercase mb-1">
                            Total Logs
                        </Text>
                        <Text className="text-2xl font-black text-accent">
                            {symptomLogs.length + moodLogs.length}
                        </Text>
                    </View>
                </View>

                {/* Health Tip */}
                <View className="bg-primary/10 dark:bg-primary/5 rounded-3xl p-6 border border-primary/20 dark:border-primary/10 mb-20">
                    <Text className="text-primary font-bold text-lg mb-2">Health Tip ✨</Text>
                    <Text className="text-text/70 dark:text-gray-400 leading-6">
                        Your cycles seem {irregularities.length > 0 ? 'irregular. Consider tracking for 3 more months and discussing patterns with your healthcare provider.' : 'regular! Regular cycles are often a sign of healthy ovulation. Keep tracking to see long-term patterns.'}
                    </Text>
                </View>

                <View className="h-20" />
            </ScrollView>
        </SafeAreaView>
    );
}
