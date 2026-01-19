import React, { useMemo, useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useCycleStore } from '../store/useCycleStore';
import { format, addDays, parseISO, isSameDay } from 'date-fns';
import { useColorScheme } from 'nativewind';
import { Circle, Heart, Droplet, AlertCircle } from 'lucide-react-native';
import { predictNextPeriods, predictFertileWindows, predictOvulation } from '../utils/AnalyticsEngine';
import { triggerHaptic } from '../utils/haptics';
import EnhancedLoggingModal from '../components/EnhancedLoggingModal';

export default function CalendarScreen() {
    const {
        lastPeriodStart,
        cycleLength,
        periodDuration,
        symptomLogs,
        moodLogs,
        history
    } = useCycleStore();

    const { colorScheme } = useColorScheme();
    const isDark = colorScheme === 'dark';

    const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
    const [showLogModal, setShowLogModal] = useState(false);

    // Generate predictions
    const periodPredictions = useMemo(() =>
        predictNextPeriods(lastPeriodStart, cycleLength, history, 12),
        [lastPeriodStart, cycleLength, history]
    );

    const ovulationPredictions = useMemo(() =>
        predictOvulation(lastPeriodStart, cycleLength, periodDuration),
        [lastPeriodStart, cycleLength, periodDuration]
    );

    const fertileWindows = useMemo(() =>
        predictFertileWindows(ovulationPredictions || []),
        [ovulationPredictions]
    );

    // Build marked dates
    const markedDates = useMemo(() => {
        if (!lastPeriodStart) return {};

        const marks = {};

        // Mark predicted periods
        periodPredictions?.forEach(prediction => {
            const periodDate = parseISO(prediction.date);
            for (let i = 0; i < periodDuration; i++) {
                const d = addDays(periodDate, i);
                const dateStr = format(d, 'yyyy-MM-dd');
                marks[dateStr] = {
                    color: prediction.confidence === 'high' ? '#FF8E9E' :
                        prediction.confidence === 'medium' ? '#FFB4C0' : '#FFD4DC',
                    textColor: 'white',
                    startingDay: i === 0,
                    endingDay: i === periodDuration - 1,
                    period: true,
                };
            }
        });

        // Mark fertile windows
        fertileWindows?.forEach(window => {
            let curr = parseISO(window.start);
            const end = parseISO(window.end);

            while (curr <= end) {
                const dateStr = format(curr, 'yyyy-MM-dd');
                if (!marks[dateStr]?.period) {
                    const isPeak = isSameDay(curr, parseISO(window.peak));
                    marks[dateStr] = {
                        color: isPeak ? '#A855F7' : (isDark ? '#7C4DFF40' : '#E9D5FF'),
                        textColor: isPeak ? 'white' : (isDark ? '#C4B5FD' : '#7C4DFF'),
                        fertility: true,
                        peak: isPeak,
                    };
                }
                curr = addDays(curr, 1);
            }
        });

        // Mark days with logs
        symptomLogs?.forEach(log => {
            if (marks[log.date]) {
                marks[log.date].marked = true;
                marks[log.date].dotColor = '#EF4444';
            } else {
                marks[log.date] = {
                    marked: true,
                    dotColor: '#EF4444',
                };
            }
        });

        moodLogs?.forEach(log => {
            if (marks[log.date]) {
                marks[log.date].dots = [...(marks[log.date].dots || []), { color: '#F59E0B' }];
            } else {
                marks[log.date] = {
                    marked: true,
                    dotColor: '#F59E0B',
                };
            }
        });

        // Selected date
        if (marks[selectedDate]) {
            marks[selectedDate].selected = true;
        } else {
            marks[selectedDate] = { selected: true, selectedColor: '#FF8E9E' };
        }

        return marks;
    }, [lastPeriodStart, cycleLength, periodDuration, periodPredictions, fertileWindows, symptomLogs, moodLogs, selectedDate, isDark]);

    // Get data for selected date
    const selectedDateData = useMemo(() => {
        const symptomsOnDate = symptomLogs?.find(log => log.date === selectedDate);
        const moodOnDate = moodLogs?.find(log => log.date === selectedDate);

        const isPeriodDate = periodPredictions?.some(pred => {
            const pDate = parseISO(pred.date);
            for (let i = 0; i < periodDuration; i++) {
                if (isSameDay(addDays(pDate, i), parseISO(selectedDate))) {
                    return true;
                }
            }
            return false;
        });

        const isFertileDate = fertileWindows?.some(window => {
            const start = parseISO(window.start);
            const end = parseISO(window.end);
            const selected = parseISO(selectedDate);
            return selected >= start && selected <= end;
        });

        return {
            symptoms: symptomsOnDate,
            mood: moodOnDate,
            isPeriod: isPeriodDate,
            isFertile: isFertileDate,
            hasLogs: symptomsOnDate || moodOnDate,
        };
    }, [selectedDate, symptomLogs, moodLogs, periodPredictions, fertileWindows, periodDuration]);

    const handleDayPress = (day) => {
        triggerHaptic('selection');
        setSelectedDate(day.dateString);
    };

    const handleQuickLog = () => {
        triggerHaptic('impactMedium');
        setShowLogModal(true);
    };

    return (
        <SafeAreaView className="flex-1 bg-background dark:bg-slate-950">
            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                <View className="p-6 pt-12">
                    <Text className="text-3xl font-bold text-text dark:text-white mb-6">Calendar</Text>

                    {/* Calendar */}
                    <View className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-slate-800 p-2 mb-6">
                        <Calendar
                            theme={{
                                backgroundColor: isDark ? '#020617' : '#ffffff',
                                calendarBackground: isDark ? '#0f172a' : '#ffffff',
                                textSectionTitleColor: '#9CA3AF',
                                selectedDayBackgroundColor: '#FF8E9E',
                                selectedDayTextColor: '#ffffff',
                                todayTextColor: '#FF8E9E',
                                dayTextColor: isDark ? '#cbd5e1' : '#2d4150',
                                textDisabledColor: isDark ? '#475569' : '#d1d5db',
                                dotColor: '#FF8E9E',
                                monthTextColor: isDark ? '#f1f5f9' : '#4A4A4A',
                                textMonthFontWeight: 'bold',
                                textDayFontSize: 16,
                                textMonthFontSize: 18,
                                arrowColor: '#FF8E9E',
                            }}
                            markingType={'period'}
                            markedDates={markedDates}
                            onDayPress={handleDayPress}
                        />
                    </View>

                    {/* Selected Date Info */}
                    <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 mb-6">
                        <View className="flex-row items-center justify-between mb-4">
                            <Text className="text-xl font-bold text-text dark:text-white">
                                {format(parseISO(selectedDate), 'EEEE, MMM dd')}
                            </Text>
                            <TouchableOpacity
                                onPress={handleQuickLog}
                                className="bg-primary px-4 py-2 rounded-full"
                            >
                                <Text className="text-white font-bold text-sm">Quick Log</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Status Tags */}
                        <View className="flex-row flex-wrap mb-4">
                            {selectedDateData.isPeriod && (
                                <View className="bg-primary/10 px-3 py-1.5 rounded-full mr-2 mb-2 flex-row items-center">
                                    <Droplet size={14} color="#FF8E9E" />
                                    <Text className="text-primary font-semibold ml-1.5 text-xs">Period Expected</Text>
                                </View>
                            )}
                            {selectedDateData.isFertile && (
                                <View className="bg-purple-100 dark:bg-purple-900/30 px-3 py-1.5 rounded-full mr-2 mb-2 flex-row items-center">
                                    <Heart size={14} color="#A855F7" />
                                    <Text className="text-purple-600 dark:text-purple-400 font-semibold ml-1.5 text-xs">Fertile Window</Text>
                                </View>
                            )}
                            {selectedDateData.hasLogs && (
                                <View className="bg-green-100 dark:bg-green-900/30 px-3 py-1.5 rounded-full mb-2 flex-row items-center">
                                    <Circle size={14} color="#10B981" fill="#10B981" />
                                    <Text className="text-green-600 dark:text-green-400 font-semibold ml-1.5 text-xs">Logged</Text>
                                </View>
                            )}
                        </View>

                        {/* Logged Data */}
                        {selectedDateData.symptoms && (
                            <View className="mb-3">
                                <Text className="text-sm font-bold text-text dark:text-white mb-2">Symptoms</Text>
                                <View className="flex-row flex-wrap">
                                    {selectedDateData.symptoms.symptoms.slice(0, 5).map((symptom, idx) => (
                                        <View key={idx} className="bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded-full mr-2 mb-1">
                                            <Text className="text-xs text-gray-600 dark:text-gray-400">
                                                {symptom.id} ({symptom.severity}/10)
                                            </Text>
                                        </View>
                                    ))}
                                </View>
                            </View>
                        )}

                        {selectedDateData.mood && (
                            <View className="mb-3">
                                <Text className="text-sm font-bold text-text dark:text-white mb-2">Mood</Text>
                                <View className="bg-gray-100 dark:bg-slate-800 px-3 py-2 rounded-2xl inline-flex self-start">
                                    <Text className="text-sm text-text dark:text-white capitalize">
                                        {selectedDateData.mood.mood} ({selectedDateData.mood.intensity}/10)
                                    </Text>
                                </View>
                            </View>
                        )}

                        {!selectedDateData.hasLogs && (
                            <View className="flex-row items-center py-4">
                                <AlertCircle size={16} color="#9CA3AF" />
                                <Text className="text-gray-500 dark:text-gray-400 ml-2 text-sm">
                                    No logs for this date. Tap Quick Log to add data.
                                </Text>
                            </View>
                        )}
                    </View>

                    {/* Legend */}
                    <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800">
                        <Text className="text-lg font-bold text-text dark:text-white mb-4">Legend</Text>

                        <View className="flex-row items-center mb-3">
                            <View className="w-5 h-5 rounded-full bg-primary mr-3" />
                            <Text className="text-text/70 dark:text-gray-400 font-medium">Period (High Confidence)</Text>
                        </View>

                        <View className="flex-row items-center mb-3">
                            <View className="w-5 h-5 rounded-full bg-purple-200 dark:bg-purple-800 mr-3" />
                            <Text className="text-text/70 dark:text-gray-400 font-medium">Fertile Window</Text>
                        </View>

                        <View className="flex-row items-center mb-3">
                            <View className="w-5 h-5 rounded-full bg-purple-500 mr-3" />
                            <Text className="text-text/70 dark:text-gray-400 font-medium">Peak Ovulation Day</Text>
                        </View>

                        <View className="flex-row items-center mb-3">
                            <View className="w-5 h-5 rounded-full border-2 border-red-500 mr-3 items-center justify-center">
                                <View className="w-1.5 h-1.5 rounded-full bg-red-500" />
                            </View>
                            <Text className="text-text/70 dark:text-gray-400 font-medium">Day with Symptoms</Text>
                        </View>

                        <View className="flex-row items-center">
                            <View className="w-5 h-5 rounded-full border-2 border-orange-500 mr-3 items-center justify-center">
                                <View className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                            </View>
                            <Text className="text-text/70 dark:text-gray-400 font-medium">Day with Mood Log</Text>
                        </View>
                    </View>

                    <View className="h-20" />
                </View>
            </ScrollView>

            {/* Logging Modal */}
            <EnhancedLoggingModal
                visible={showLogModal}
                onClose={() => setShowLogModal(false)}
                selectedDate={parseISO(selectedDate)}
            />
        </SafeAreaView>
    );
}
