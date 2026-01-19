import React, { useState, useMemo } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useCycleStore } from '../store/useCycleStore';
import { format, parseISO, differenceInDays } from 'date-fns';
import { useColorScheme } from 'nativewind';
import { Heart, Droplet, Thermometer, Calendar, TrendingUp } from 'lucide-react-native';
import { predictOvulation, predictFertileWindows } from '../utils/AnalyticsEngine';
import { getCycleStatus } from '../utils/predictions';

const { width } = Dimensions.get('window');

export default function FertilityScreen() {
    const {
        lastPeriodStart,
        cycleLength,
        periodDuration,
        bbtLogs,
        mucusLogs,
        ovulationTests,
        intimacyLogs
    } = useCycleStore();

    const { colorScheme } = useColorScheme();
    const isDark = colorScheme === 'dark';

    // Calculate current status
    const status = getCycleStatus(lastPeriodStart, cycleLength, periodDuration);

    // Predict ovulation and fertile window
    const ovulationPredictions = useMemo(() =>
        predictOvulation(lastPeriodStart, cycleLength, periodDuration),
        [lastPeriodStart, cycleLength, periodDuration]
    );

    const fertileWindows = useMemo(() =>
        predictFertileWindows(ovulationPredictions || []),
        [ovulationPredictions]
    );

    const currentFertileWindow = fertileWindows && fertileWindows[0];
    const today = format(new Date(), 'yyyy-MM-dd');

    // Check if today is in fertile window
    const isInFertileWindow = currentFertileWindow &&
        today >= currentFertileWindow.start &&
        today <= currentFertileWindow.end;

    // BBT Chart Data
    const bbtChartData = useMemo(() => {
        if (!bbtLogs || bbtLogs.length === 0) {
            return {
                labels: ['Day 1', 'Day 7', 'Day 14', 'Day 21', 'Day 28'],
                datasets: [{ data: [97.0, 97.2, 97.4, 98.0, 98.2] }], // Sample data
            };
        }

        // Get last 28 days of BBT logs
        const recentLogs = bbtLogs.slice(-28);
        const labels = recentLogs.map((log, i) => {
            if (i % 7 === 0) return `D${i + 1}`;
            return '';
        }).filter(l => l);

        const temperatures = recentLogs.map(log => log.temp);

        return {
            labels: labels.length > 0 ? labels : ['Start'],
            datasets: [{ data: temperatures.length > 0 ? temperatures : [97.0] }],
        };
    }, [bbtLogs]);

    // Calculate conception probability
    const conceptionProbability = useMemo(() => {
        if (!isInFertileWindow) return 0;

        const daysUntilOvulation = differenceInDays(
            parseISO(currentFertileWindow.peak),
            new Date()
        );

        // Highest probability 1-2 days before ovulation
        if (daysUntilOvulation === 1 || daysUntilOvulation === 2) return 33;
        if (daysUntilOvulation === 0) return 25;
        if (daysUntilOvulation === 3) return 15;
        if (daysUntilOvulation >= 4) return 5;
        if (daysUntilOvulation === -1) return 12;
        return 0;
    }, [isInFertileWindow, currentFertileWindow]);

    // Latest cervical mucus
    const latestMucus = mucusLogs && mucusLogs.length > 0 ? mucusLogs[mucusLogs.length - 1] : null;

    return (
        <SafeAreaView className="flex-1 bg-background dark:bg-slate-950">
            <ScrollView className="flex-1 p-6 pt-12" showsVerticalScrollIndicator={false}>
                <Text className="text-3xl font-bold text-text dark:text-white mb-6">
                    Fertility Tracking
                </Text>

                {/* Fertility Status Card */}
                {isInFertileWindow ? (
                    <View className="bg-gradient-to-r from-pink-500 to-rose-500 rounded-3xl p-6 mb-6 shadow-lg">
                        <View className="flex-row items-center mb-2">
                            <Heart size={24} color="white" />
                            <Text className="text-white text-xl font-bold ml-2">Peak Fertility Window</Text>
                        </View>
                        <Text className="text-white/90 text-base mb-4">
                            You{"'"}re in your fertile window! This is the best time to conceive.
                        </Text>
                        <View className="bg-white/20 rounded-2xl p-4">
                            <Text className="text-white text-sm font-semibold mb-1">Daily Conception Probability</Text>
                            <Text className="text-white text-4xl font-black">{conceptionProbability}%</Text>
                        </View>
                    </View>
                ) : (
                    <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                        <View className="flex-row items-center mb-2">
                            <Calendar size={24} color="#FF8E9E" />
                            <Text className="text-text dark:text-white text-xl font-bold ml-2">Not Fertile Today</Text>
                        </View>
                        <Text className="text-gray-600 dark:text-gray-400 text-base">
                            {currentFertileWindow ?
                                `Your next fertile window starts on ${format(parseISO(currentFertileWindow.start), 'MMM dd')}` :
                                'Track your cycle to predict fertile windows.'
                            }
                        </Text>
                    </View>
                )}

                {/* Quick Stats */}
                <View className="flex-row justify-between mb-6">
                    <View className="bg-white dark:bg-slate-900 rounded-2xl p-4 flex-1 mr-2 border border-gray-200 dark:border-slate-800">
                        <Text className="text-gray-500 dark:text-gray-400 text-xs font-bold mb-1">CyclDay</Text>
                        <Text className="text-primary text-3xl font-black">{status.currentDay}</Text>
                    </View>
                    <View className="bg-white dark:bg-slate-900 rounded-2xl p-4 flex-1 mx-1 border border-gray-200 dark:border-slate-800">
                        <Text className="text-gray-500 dark:text-gray-400 text-xs font-bold mb-1">Est. Ovulation</Text>
                        <Text className="text-primary text-base font-black">
                            {ovulationPredictions && ovulationPredictions[0] ?
                                format(parseISO(ovulationPredictions[0].date), 'MMM dd') :
                                'N/A'
                            }
                        </Text>
                    </View>
                    <View className="bg-white dark:bg-slate-900 rounded-2xl p-4 flex-1 ml-2 border border-gray-200 dark:border-slate-800">
                        <Text className="text-gray-500 dark:text-gray-400 text-xs font-bold mb-1">BBT Logs</Text>
                        <Text className="text-primary text-3xl font-black">{bbtLogs?.length || 0}</Text>
                    </View>
                </View>

                {/* BBT Chart */}
                <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                    <View className="flex-row items-center justify-between mb-4">
                        <View className="flex-row items-center">
                            <Thermometer size={20} color="#FF8E9E" />
                            <Text className="text-text dark:text-white text-lg font-bold ml-2">
                                Basal Body Temperature
                            </Text>
                        </View>
                        <TouchableOpacity>
                            <Text className="text-primary font-semibold">Details</Text>
                        </TouchableOpacity>
                    </View>

                    {bbtLogs && bbtLogs.length > 0 ? (
                        <LineChart
                            data={bbtChartData}
                            width={width - 80}
                            height={220}
                            chartConfig={{
                                backgroundColor: isDark ? "#0f172a" : "#ffffff",
                                backgroundGradientFrom: isDark ? "#0f172a" : "#ffffff",
                                backgroundGradientTo: isDark ? "#0f172a" : "#ffffff",
                                decimalPlaces: 1,
                                color: (opacity = 1) => `rgba(255, 142, 158, ${opacity})`,
                                labelColor: (opacity = 1) => isDark ? `rgba(148, 163, 184, ${opacity})` : `rgba(74, 74, 74, ${opacity})`,
                                style: { borderRadius: 16 },
                                propsForDots: {
                                    r: "4",
                                    strokeWidth: "2",
                                    stroke: "#FF8E9E"
                                }
                            }}
                            bezier
                            style={{
                                marginVertical: 8,
                                borderRadius: 16,
                            }}
                        />
                    ) : (
                        <View className="items-center justify-center py-12">
                            <Thermometer size={48} color="#D1D5DB" />
                            <Text className="text-gray-400 dark:text-gray-600 mt-4 text-center">
                                Start logging your BBT every morning{'\n'}to track ovulation patterns
                            </Text>
                            <TouchableOpacity className="mt-6 bg-primary px-6 py-3 rounded-full">
                                <Text className="text-white font-bold">Log BBT</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

                {/* Cervical Mucus Status */}
                <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                    <View className="flex-row items-center mb-4">
                        <Droplet size={20} color="#FF8E9E" />
                        <Text className="text-text dark:text-white text-lg font-bold ml-2">
                            Cervical Mucus
                        </Text>
                    </View>

                    {latestMucus ? (
                        <View className="bg-gray-50 dark:bg-slate-800 rounded-2xl p-4">
                            <Text className="text-gray-600 dark:text-gray-400 text-sm mb-2">Latest observation:</Text>
                            <View className="flex-row items-center justify-between">
                                <Text className="text-text dark:text-white text-lg font-bold capitalize">
                                    {latestMucus.type.replace('_', ' ')}
                                </Text>
                                <View className={`px-3 py-1 rounded-full ${latestMucus.type === 'eggwhite' ? 'bg-green-500' :
                                    latestMucus.type === 'watery' ? 'bg-yellow-500' :
                                        'bg-gray-400'
                                    }`}>
                                    <Text className="text-white text-xs font-bold">
                                        {latestMucus.type === 'eggwhite' || latestMucus.type === 'watery' ? 'FERTILE' : 'NOT FERTILE'}
                                    </Text>
                                </View>
                            </View>
                        </View>
                    ) : (
                        <Text className="text-gray-400 dark:text-gray-600 text-center py-4">
                            No mucus observations logged yet
                        </Text>
                    )}
                </View>

                {/* Fertile Window Calendar Preview */}
                {fertileWindows && fertileWindows[0] && (
                    <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                        <Text className="text-text dark:text-white text-lg font-bold mb-4">
                            Upcoming Fertile Windows
                        </Text>
                        {fertileWindows.slice(0, 3).map((window, index) => (
                            <View
                                key={index}
                                className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-slate-800 last:border-0"
                            >
                                <View>
                                    <Text className="text-text dark:text-white font-semibold">
                                        Window #{index + 1}
                                    </Text>
                                    <Text className="text-gray-500 dark:text-gray-400 text-sm">
                                        {format(parseISO(window.start), 'MMM dd')} - {format(parseISO(window.end), 'MMM dd')}
                                    </Text>
                                </View>
                                <View className={`px-3 py-1 rounded-full ${window.confidence === 'high' ? 'bg-green-500' :
                                    window.confidence === 'medium' ? 'bg-yellow-500' : 'bg-gray-400'
                                    }`}>
                                    <Text className="text-white text-xs font-bold uppercase">
                                        {window.confidence}
                                    </Text>
                                </View>
                            </View>
                        ))}
                    </View>
                )}

                {/* Tips Section */}
                <View className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-6 mb-20">
                    <Text className="text-white text-lg font-bold mb-3">💡 Fertility Tips</Text>
                    <View className="space-y-2">
                        <Text className="text-white/90 text-sm mb-2">
                            • Log your BBT every morning at the same time before getting out of bed
                        </Text>
                        <Text className="text-white/90 text-sm mb-2">
                            • Check cervical mucus daily - {"\"egg white\""} consistency indicates peak fertility
                        </Text>
                        <Text className="text-white/90 text-sm mb-2">
                            • The 2 days before ovulation have the highest conception rates (33% per cycle)
                        </Text>
                        <Text className="text-white/90 text-sm">
                            • Regular intimacy every 2-3 days throughout your cycle increases overall chances
                        </Text>
                    </View>
                </View>

                <View className="h-20" />
            </ScrollView>
        </SafeAreaView>
    );
}
