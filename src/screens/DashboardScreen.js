import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, Alert, Dimensions } from 'react-native';
import { useCycleStore } from '../store/useCycleStore';
import { getCycleStatus } from '../utils/predictions';
import { format } from 'date-fns';
import { Plus, ChevronRight, Menu } from 'lucide-react-native';
import { triggerHaptic } from '../utils/haptics';
import { getPhaseData } from '../utils/cycleSyncing';
import CycleRing from '../components/CycleRing';
import HormoneChart from '../components/HormoneChart';
import EnhancedLoggingModal from '../components/EnhancedLoggingModal';

const { width } = Dimensions.get('window');

export default function DashboardScreen() {
    const { lastPeriodStart, cycleLength, periodDuration, appMode } = useCycleStore();
    const [showLog, setShowLog] = useState(false);

    // Core Calculations
    const status = getCycleStatus(lastPeriodStart, cycleLength, periodDuration);
    const phaseData = getPhaseData(status.currentDay, cycleLength, periodDuration);

    const handleSaveLogs = (_data) => {
        setShowLog(false);
    };

    return (
        <SafeAreaView className="flex-1 bg-[#121212]">
            {/* Header */}
            <View className="px-6 pt-4 pb-2 flex-row justify-between items-center">
                <Text className="text-white/60 font-medium">Your current cycle</Text>
                <TouchableOpacity className="w-10 h-10 bg-white/10 rounded-full items-center justify-center">
                    <Menu color="white" size={24} />
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>


                {/* Mode Selector */}
                <View className="items-center mt-6">
                    <TouchableOpacity className="bg-white/10 px-4 py-2 rounded-full flex-row items-center">
                        <Text className="text-cyan-400 font-bold mr-2">Mode: {appMode === 'PERIOD' ? 'Period Tracking' : appMode}</Text>
                        <ChevronRight color="#22D3EE" size={16} />
                    </TouchableOpacity>
                </View>

                {/* Circular Visualizer */}
                <View className="items-center mt-8 mb-10">
                    <CycleRing
                        size={width * 0.8}
                        currentDay={status.currentDay}
                        cycleLength={cycleLength}
                        periodDuration={periodDuration}
                        status={status.status}
                    />
                </View>

                {/* Logging Button */}
                <TouchableOpacity
                    className="mx-6 bg-[#262626] py-3 rounded-2xl flex-row items-center justify-center mb-10"
                    onPress={() => setShowLog(true)}
                >
                    <View className="w-8 h-8 rounded-full bg-orange-500 items-center justify-center mr-3">
                        <Plus color="white" size={20} />
                    </View>
                    <Text className="text-white text-lg font-bold">How do you feel today?</Text>
                    <ChevronRight color="white" size={24} className="ml-2" />
                </TouchableOpacity>

                {/* Educational Content / Insights */}
                <View className="px-6 mb-12">
                    <Text className="text-white text-2xl font-bold mb-6">It{"'"}s your {phaseData.label.toLowerCase()}</Text>

                    {/* Hormone Chart */}
                    <View className="bg-[#1A1A1A] p-6 rounded-[40px] mb-8 items-center border border-white/5">
                        <HormoneChart width={width - 80} currentDay={status.currentDay} />
                    </View>

                    {/* Explanatory Text */}
                    <Text className="text-white/80 text-lg leading-7 mb-6">
                        {phaseData.longDesc}
                    </Text>

                    {/* Hormone Details */}
                    <View className="bg-white/5 p-6 rounded-3xl mb-8 border border-white/5">
                        {Object.entries(phaseData.hormones).map(([h, level]) => (
                            <View key={h} className="flex-row items-center mb-3">
                                <Text className="text-white/60 font-bold w-12 uppercase text-xs">{h === 'estrogen' ? 'E2' : h.toUpperCase()}:</Text>
                                <Text className="text-white font-medium text-lg ml-2">{level}</Text>
                            </View>
                        ))}
                    </View>

                    {/* Common Experiences */}
                    <Text className="text-white text-xl font-bold mb-4">Common Experiences</Text>
                    <View className="mb-8">
                        {phaseData.commonExperiences.map((exp, i) => (
                            <View key={i} className="flex-row items-start mb-4">
                                <View className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2.5 mr-3" />
                                <Text className="text-white/80 text-lg flex-1 leading-6">{exp}</Text>
                            </View>
                        ))}
                    </View>

                    {/* Navigation Link to more info */}
                    <TouchableOpacity className="flex-row items-center justify-between py-6 border-t border-b border-white/10">
                        <Text className="text-white text-lg font-bold">More on {phaseData.label.toLowerCase()}</Text>
                        <ChevronRight color="white" size={24} />
                    </TouchableOpacity>
                </View>

                {/* Community Section (Mock) */}
                <View className="px-6 mb-20">
                    <Text className="text-white text-xl font-bold mb-4">People with Clue often track</Text>
                    <Text className="text-white/40 mb-6">During the {phaseData.label.toLowerCase()}, here{"'"}s what the community tracks most.</Text>

                    {/* Mock Progress Bars */}
                    {[
                        { label: 'Cramps', pct: 78 },
                        { label: 'Skin', pct: 65 },
                        { label: 'Mood', pct: 90 },
                    ].map((item, i) => (
                        <View key={i} className="mb-4">
                            <View className="flex-row justify-between mb-2">
                                <Text className="text-white/80 font-medium">{item.label}</Text>
                                <Text className="text-white/40">{item.pct}%</Text>
                            </View>
                            <View className="h-2 bg-white/5 rounded-full overflow-hidden">
                                <View className="h-full bg-cyan-500/50" style={{ width: `${item.pct}%` }} />
                            </View>
                        </View>
                    ))}
                </View>

                <View className="h-20" />
            </ScrollView>

            <EnhancedLoggingModal
                visible={showLog}
                onClose={() => setShowLog(false)}
                selectedDate={new Date()}
            />
        </SafeAreaView>
    );
}
