import React, { useState, useMemo } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, TextInput, Dimensions } from 'react-native';
import { useCycleStore } from '../store/useCycleStore';
import { format, differenceInDays, addDays, differenceInWeeks } from 'date-fns';
import { Baby, Heart, Scale, Calendar, Activity, FileText, Package } from 'lucide-react-native';
import { triggerHaptic } from '../utils/haptics';
import KickCounter from '../components/KickCounter';

const { width } = Dimensions.get('window');

const PREGNANCY_WEEKS_DATA = {
    4: { size: 'Poppy seed', emoji: '🌱', length: '2mm', development: 'Implantation complete' },
    8: { size: 'Raspberry', emoji: '🫐', length: '1.6cm', development: 'Heart beating, limbs forming' },
    12: { size: 'Lime', emoji: '🍋', length: '5.4cm', development: 'All organs formed, can swallow' },
    16: { size: 'Avocado', emoji: '🥑', length: '11.6cm', development: 'Can hear sounds, moving actively' },
    20: { size: 'Banana', emoji: '🍌', length: '25.6cm', development: 'Halfway there! Can feel kicks' },
    24: { size: 'Corn', emoji: '🌽', length: '30cm', development: 'Lungs developing, gaining weight' },
    28: { size: 'Eggplant', emoji: '🍆', length: '37.6cm', development: 'Eyes open, dreaming begins' },
    32: { size: 'Jicama', emoji: '🥥', length: '42.4cm', development: 'Practicing breathing, less room to move' },
    36: { size: 'Papaya', emoji: '🥭', length: '47.4cm', development: 'Almost ready! Turning head down' },
    40: { size: 'Watermelon', emoji: '🍉', length: '51.2cm', development: 'Ready to meet you!' },
};

export default function PregnancyScreen() {
    const { dueDate, conceptionDate, pregnancyLogs, addPregnancyLog, addWeightLog } = useCycleStore();

    const [showKickCounter, setShowKickCounter] = useState(false);
    const [weight, setWeight] = useState('');
    const [todaySymptoms, setTodaySymptoms] = useState([]);

    // Calculate pregnancy week
    const pregnancyWeek = useMemo(() => {
        if (!conceptionDate && !dueDate) return 0;

        const refDate = conceptionDate ? new Date(conceptionDate) : addDays(new Date(dueDate), -280);
        return Math.floor(differenceInWeeks(new Date(), refDate));
    }, [conceptionDate, dueDate]);

    const daysUntilDue = useMemo(() => {
        if (!dueDate) return null;
        return differenceInDays(new Date(dueDate), new Date());
    }, [dueDate]);

    const weekData = PREGNANCY_WEEKS_DATA[pregnancyWeek] || PREGNANCY_WEEKS_DATA[40];
    const progressPercent = Math.min(100, (pregnancyWeek / 40) * 100);

    const commonSymptoms = [
        { id: 'nausea', label: 'Nausea', icon: '🤢' },
        { id: 'fatigue', label: 'Fatigue', icon: '😴' },
        { id: 'heartburn', label: 'Heartburn', icon: '🔥' },
        { id: 'back_pain', label: 'Back Pain', icon: '🦴' },
        { id: 'swelling', label: 'Swelling', icon: '🫧' },
        { id: 'contractions', label: 'Braxton Hicks', icon: '⚡' },
    ];

    const toggleSymptom = (symptomId) => {
        triggerHaptic('selection');
        if (todaySymptoms.includes(symptomId)) {
            setTodaySymptoms(prev => prev.filter(s => s !== symptomId));
        } else {
            setTodaySymptoms(prev => [...prev, symptomId]);
        }
    };

    const handleSaveWeight = () => {
        if (weight) {
            const today = format(new Date(), 'yyyy-MM-dd');
            addWeightLog(today, parseFloat(weight), 'kg');
            triggerHaptic('notificationSuccess');
            setWeight('');
        }
    };

    const handleSaveSymptoms = () => {
        if (todaySymptoms.length > 0) {
            const today = format(new Date(), 'yyyy-MM-dd');
            addPregnancyLog(today, { symptoms: todaySymptoms });
            triggerHaptic('notificationSuccess');
            setTodaySymptoms([]);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-background dark:bg-slate-950">
            <ScrollView className="flex-1 p-6 pt-12" showsVerticalScrollIndicator={false}>
                <Text className="text-3xl font-bold text-text dark:text-white mb-6">
                    Pregnancy Journey
                </Text>

                {/* Week Card */}
                <View className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-3xl p-6 mb-6 shadow-lg">
                    <View className="flex-row items-center justify-between mb-4">
                        <View>
                            <Text className="text-white/80 text-sm font-semibold">You&apos;re at</Text>
                            <Text className="text-white text-4xl font-black">{pregnancyWeek} Weeks</Text>
                        </View>
                        <Text className="text-7xl">{weekData.emoji}</Text>
                    </View>

                    {/* Progress Bar */}
                    <View className="mb-4">
                        <View className="h-3 bg-white/20 rounded-full overflow-hidden">
                            <View
                                className="h-full bg-white rounded-full"
                                style={{ width: `${progressPercent}%` }}
                            />
                        </View>
                        <Text className="text-white/90 text-xs mt-2 text-center">
                            {daysUntilDue ? `${daysUntilDue} days until due date` : 'Set your due date in settings'}
                        </Text>
                    </View>

                    {/* Baby Info */}
                    <View className="bg-white/20 rounded-2xl p-4">
                        <Text className="text-white text-sm mb-2">Baby is the size of a</Text>
                        <Text className="text-white text-2xl font-bold mb-3">{weekData.size}</Text>
                        <View className="flex-row justify-between">
                            <View>
                                <Text className="text-white/80 text-xs">Length</Text>
                                <Text className="text-white text-lg font-bold">{weekData.length}</Text>
                            </View>
                            <View className="flex-1 ml-4">
                                <Text className="text-white/80 text-xs">Development</Text>
                                <Text className="text-white text-sm font-semibold">{weekData.development}</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Quick Actions */}
                <View className="flex-row mb-6">
                    <TouchableOpacity
                        className="flex-1 bg-white dark:bg-slate-900 rounded-2xl p-4 mr-2 border border-gray-200 dark:border-slate-800 items-center"
                        onPress={() => setShowKickCounter(true)}
                    >
                        <Activity size={24} color="#FF8E9E" />
                        <Text className="text-text dark:text-white font-bold mt-2">Count Kicks</Text>
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-1 bg-white dark:bg-slate-900 rounded-2xl p-4 ml-2 border border-gray-200 dark:border-slate-800 items-center">
                        <FileText size={24} color="#FF8E9E" />
                        <Text className="text-text dark:text-white font-bold mt-2">Birth Plan</Text>
                    </TouchableOpacity>
                </View>

                {/* Weight Tracker */}
                <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                    <View className="flex-row items-center mb-4">
                        <Scale size={20} color="#FF8E9E" />
                        <Text className="text-text dark:text-white text-lg font-bold ml-2">Weight Tracker</Text>
                    </View>
                    <View className="flex-row">
                        <TextInput
                            className="flex-1 bg-gray-50 dark:bg-slate-800 p-4 rounded-2xl border border-gray-200 dark:border-slate-700 text-text dark:text-white mr-2"
                            placeholder="Enter weight (kg)"
                            placeholderTextColor="#94a3b8"
                            keyboardType="decimal-pad"
                            value={weight}
                            onChangeText={setWeight}
                        />
                        <TouchableOpacity
                            onPress={handleSaveWeight}
                            className="bg-primary px-6 py-4 rounded-2xl justify-center"
                        >
                            <Text className="text-white font-bold">Save</Text>
                        </TouchableOpacity>
                    </View>
                    <Text className="text-gray-500 dark:text-gray-400 text-xs mt-3">
                        Recommended gain: 11-16kg (25-35 lbs) for average BMI
                    </Text>
                </View>

                {/* Symptoms Tracker */}
                <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                    <View className="flex-row items-center justify-between mb-4">
                        <View className="flex-row items-center">
                            <Heart size={20} color="#FF8E9E" />
                            <Text className="text-text dark:text-white text-lg font-bold ml-2">
                                Today&apos;s Symptoms
                            </Text>
                        </View>
                        {todaySymptoms.length > 0 && (
                            <TouchableOpacity onPress={handleSaveSymptoms}>
                                <Text className="text-primary font-bold">Save</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                    <View className="flex-row flex-wrap">
                        {commonSymptoms.map(symptom => (
                            <TouchableOpacity
                                key={symptom.id}
                                onPress={() => toggleSymptom(symptom.id)}
                                className={`mr-2 mb-2 px-4 py-2 rounded-full border-2 ${todaySymptoms.includes(symptom.id)
                                        ? 'bg-primary border-primary'
                                        : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700'
                                    }`}
                            >
                                <Text className={`${todaySymptoms.includes(symptom.id) ? 'text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                                    {symptom.icon} {symptom.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Milestones */}
                <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                    <View className="flex-row items-center mb-4">
                        <Calendar size={20} color="#FF8E9E" />
                        <Text className="text-text dark:text-white text-lg font-bold ml-2">Upcoming Milestones</Text>
                    </View>
                    <View>
                        {[
                            { week: 12, title: 'First Trimester Complete', icon: '🎉' },
                            { week: 20, title: 'Anatomy Scan', icon: '🏥' },
                            { week: 28, title: 'Third Trimester Begins', icon: '🌟' },
                            { week: 37, title: 'Full Term!', icon: '✨' },
                        ]
                            .filter(m => m.week > pregnancyWeek)
                            .slice(0, 3)
                            .map((milestone, index) => (
                                <View
                                    key={index}
                                    className="flex-row items-center py-3 border-b border-gray-100 dark:border-slate-800 last:border-0"
                                >
                                    <Text className="text-3xl mr-3">{milestone.icon}</Text>
                                    <View className="flex-1">
                                        <Text className="text-text dark:text-white font-semibold">{milestone.title}</Text>
                                        <Text className="text-gray-500 dark:text-gray-400 text-sm">Week {milestone.week}</Text>
                                    </View>
                                    <Text className="text-primary font-bold">{milestone.week - pregnancyWeek} weeks</Text>
                                </View>
                            ))}
                    </View>
                </View>

                {/* Hospital Bag Checklist */}
                <View className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-6 mb-20">
                    <View className="flex-row items-center mb-3">
                        <Package size={24} color="white" />
                        <Text className="text-white text-lg font-bold ml-2">Hospital Bag Checklist</Text>
                    </View>
                    <Text className="text-white/90 mb-4">
                        Start packing around week 36. Tap to view full checklist.
                    </Text>
                    <TouchableOpacity className="bg-white/20 px-6 py-3 rounded-full self-start">
                        <Text className="text-white font-bold">View Checklist</Text>
                    </TouchableOpacity>
                </View>

                <View className="h-20" />
            </ScrollView>

            {/* Kick Counter Modal */}
            <KickCounter
                visible={showKickCounter}
                onClose={() => setShowKickCounter(false)}
                onSave={(kickData) => {
                    const today = format(new Date(), 'yyyy-MM-dd');
                    addPregnancyLog(today, { kicks: kickData });
                    setShowKickCounter(false);
                }}
            />
        </SafeAreaView>
    );
}
