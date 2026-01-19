import React, { useMemo } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { useCycleStore } from '../store/useCycleStore';
import { getCycleStatus } from '../utils/predictions';
import { getPhaseData } from '../utils/cycleSyncing';
import { Apple, Dumbbell, Moon, Droplet, Heart, Sparkles, Brain, Zap } from 'lucide-react-native';

export default function CycleSyncingScreen() {
    const { lastPeriodStart, cycleLength, periodDuration } = useCycleStore();

    const status = getCycleStatus(lastPeriodStart, cycleLength, periodDuration);
    const phaseData = getPhaseData(status.currentDay, cycleLength, periodDuration);

    // Enhanced recommendations based on cycle phase
    const recommendations = useMemo(() => {
        const phase = phaseData.phase;

        const data = {
            menstrual: {
                nutrition: [
                    { icon: '🥬', title: 'Iron-Rich Foods', desc: 'Spinach, red meat, lentils to replenish iron loss', priority: 'high' },
                    { icon: '🥑', title: 'Healthy Fats', desc: 'Avocado, nuts, salmon for hormone balance', priority: 'high' },
                    { icon: '🫖', title: 'Herbal Teas', desc: 'Ginger, chamomile for cramp relief', priority: 'medium' },
                    { icon: '🍫', title: 'Dark Chocolate', desc: 'Magnesium for mood and cramps (70%+ cacao)', priority: 'medium' },
                ],
                exercise: [
                    { icon: '🧘‍♀️', title: 'Gentle Yoga', desc: 'Restorative poses, avoid inversions', intensity: 'low' },
                    { icon: '🚶‍♀️', title: 'Light Walking', desc: '15-20 min walks to boost mood', intensity: 'low' },
                    { icon: '🛀', title: 'Stretching', desc: 'Focus on hips and lower back', intensity: 'low' },
                ],
                selfcare: [
                    { icon: '💤', title: 'Extra Sleep', desc: 'Aim for 8-9 hours, rest when needed' },
                    { icon: '🔥', title: 'Heat Therapy', desc: 'Heating pad for cramp relief' },
                    { icon: '📵', title: 'Reduce Stress', desc: 'Limit commitments, say no when needed' },
                    { icon: '🛁', title: 'Warm Baths', desc: 'with Epsom salts for relaxation' },
                ],
                energy: 'low',
                focus: 'Rest & Recovery',
            },
            follicular: {
                nutrition: [
                    { icon: '🥚', title: 'Protein Power', desc: 'Eggs, chicken, Greek yogurt for energy', priority: 'high' },
                    { icon: '🥦', title: 'Cruciferous Veggies', desc: 'Broccoli, cauliflower support estrogen metabolism', priority: 'high' },
                    { icon: '🫐', title: 'Berries', desc: 'Antioxidants for skin and energy', priority: 'medium' },
                    { icon: '🌾', title: 'Complex Carbs', desc: 'Oats, quinoa for sustained energy', priority: 'medium' },
                ],
                exercise: [
                    { icon: '🏃‍♀️', title: 'HIIT Training', desc: 'Your body can handle intense workouts', intensity: 'high' },
                    { icon: '🏋️‍♀️', title: 'Strength Training', desc: 'Build muscle, lift heavy', intensity: 'high' },
                    { icon: '🚴‍♀️', title: 'Cardio', desc: 'Running, cycling, dancing', intensity: 'high' },
                ],
                selfcare: [
                    { icon: '🎯', title: 'Set Goals', desc: 'Best time for new projects and challenges' },
                    { icon: '💼', title: 'Important Meetings', desc: 'Schedule key conversations and presentations' },
                    { icon: '🎨', title: 'Try New Things', desc: 'High creativity and openness' },
                    { icon: '👥', title: 'Socialize', desc: 'Peak time for social activities' },
                ],
                energy: 'high',
                focus: 'Growth & Action',
            },
            ovulatory: {
                nutrition: [
                    { icon: '🥗', title: 'Fiber-Rich Foods', desc: 'Support estrogen elimination', priority: 'high' },
                    { icon: '🍓', title: 'Anti-inflammatory', desc: 'Berries, turmeric, leafy greens', priority: 'high' },
                    { icon: '🥜', title: 'Healthy Fats', desc: 'Almonds, chia seeds, olive oil', priority: 'medium' },
                    { icon: '🐟', title: 'Omega-3s', desc: 'Salmon, sardines for hormone balance', priority: 'high' },
                ],
                exercise: [
                    { icon: '💃', title: 'Dance & Group Classes', desc: 'Peak coordination and social energy', intensity: 'high' },
                    { icon: '⛰️', title: 'Challenging Workouts', desc: 'Hiking, crossfit, bootcamp', intensity: 'high' },
                    { icon: '🧗‍♀️', title: 'Rock Climbing', desc: 'Great strength and focus', intensity: 'high' },
                ],
                selfcare: [
                    { icon: '💬', title: 'Important Conversations', desc: 'Peak communication skills' },
                    { icon: '💕', title: 'Intimacy', desc: 'Highest libido and connection' },
                    { icon: '📸', title: 'Photos & Events', desc: 'You likely look and feel your best' },
                    { icon: '🎤', title: 'Public Speaking', desc: 'Confidence is at its peak' },
                ],
                energy: 'peak',
                focus: 'Connection & Performance',
            },
            luteal: {
                nutrition: [
                    { icon: '🍠', title: 'Complex Carbs', desc: 'Sweet potato, brown rice for serotonin', priority: 'high' },
                    { icon: '🥬', title: 'Magnesium Foods', desc: 'Dark leafy greens, pumpkin seeds for PMS', priority: 'high' },
                    { icon: '🫘', title: 'B-Vitamins', desc: 'Lentils, chickpeas for mood', priority: 'high' },
                    { icon: '🍌', title: 'Potassium', desc: 'Bananas, avocado for bloating', priority: 'medium' },
                ],
                exercise: [
                    { icon: '🏊‍♀️', title: 'Swimming', desc: 'Low-impact, full-body workout', intensity: 'moderate' },
                    { icon: '🧘', title: 'Pilates', desc: 'Controlled movements, core focus', intensity: 'moderate' },
                    { icon: '🚶‍♀️', title: 'Moderate Walking', desc: '30-40 min, steady pace', intensity: 'moderate' },
                ],
                selfcare: [
                    { icon: '📅', title: 'Organize & Plan', desc: 'Detail-oriented tasks feel easier' },
                    { icon: '🏠', title: 'Nesting Activities', desc: 'Cleaning, organizing feel satisfying' },
                    { icon: '📖', title: 'Solo Time', desc: 'Recharge with quiet activities' },
                    { icon: '🧘‍♀️', title: 'Stress Management', desc: 'Meditation, breathwork essential' },
                ],
                energy: 'declining',
                focus: 'Introspection & Preparation',
            },
        };

        return data[phase] || data.menstrual;
    }, [phaseData.phase]);

    const energyColor = {
        low: '#EF4444',
        declining: '#F59E0B',
        high: '#10B981',
        peak: '#8B5CF6',
    }[recommendations.energy];

    return (
        <SafeAreaView className="flex-1 bg-background dark:bg-slate-950">
            <ScrollView className="flex-1 p-6 pt-12" showsVerticalScrollIndicator={false}>
                <Text className="text-3xl font-bold text-text dark:text-white mb-2">Cycle Syncing</Text>
                <Text className="text-gray-600 dark:text-gray-400 mb-6">
                    Optimize your lifestyle based on your cycle phase
                </Text>

                {/* Current Phase Card */}
                <View className="bg-gradient-to-r from-primary to-purple-500 rounded-3xl p-6 mb-6 shadow-lg">
                    <View className="flex-row items-center justify-between mb-3">
                        <View>
                            <Text className="text-white/80 text-sm font-semibold">Current Phase</Text>
                            <Text className="text-white text-3xl font-black capitalize">{phaseData.phase}</Text>
                        </View>
                        <View className="bg-white/20 px-4 py-2 rounded-full">
                            <Text className="text-white font-bold">Day {status.currentDay}</Text>
                        </View>
                    </View>

                    <View className="bg-white/20 rounded-2xl p-4 mb-3">
                        <Text className="text-white text-sm mb-2">{phaseData.description}</Text>
                    </View>

                    <View className="flex-row items-center">
                        <Zap size={16} color="white" />
                        <Text className="text-white/90 text-sm ml-2">Energy Level: </Text>
                        <View className="px-3 py-1 rounded-full ml-2" style={{ backgroundColor: energyColor }}>
                            <Text className="text-white font-bold text-xs uppercase">{recommendations.energy}</Text>
                        </View>
                    </View>
                </View>

                {/* Nutrition Recommendations */}
                <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                    <View className="flex-row items-center mb-4">
                        <Apple size={20} color="#FF8E9E" />
                        <Text className="text-text dark:text-white text-lg font-bold ml-2">
                            Nutrition for {recommendations.focus}
                        </Text>
                    </View>

                    {recommendations.nutrition.map((item, index) => (
                        <View key={index} className="flex-row py-3 border-b border-gray-100 dark:border-slate-800 last:border-0">
                            <Text className="text-3xl mr-3">{item.icon}</Text>
                            <View className="flex-1">
                                <View className="flex-row items-center justify-between mb-1">
                                    <Text className="text-text dark:text-white font-semibold">{item.title}</Text>
                                    {item.priority === 'high' && (
                                        <View className="bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full">
                                            <Text className="text-green-600 dark:text-green-400 text-xs font-bold">PRIORITY</Text>
                                        </View>
                                    )}
                                </View>
                                <Text className="text-gray-600 dark:text-gray-400 text-sm">{item.desc}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Exercise Recommendations */}
                <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                    <View className="flex-row items-center mb-4">
                        <Dumbbell size={20} color="#FF8E9E" />
                        <Text className="text-text dark:text-white text-lg font-bold ml-2">
                            Workout Recommendations
                        </Text>
                    </View>

                    {recommendations.exercise.map((item, index) => (
                        <View key={index} className="flex-row py-3 border-b border-gray-100 dark:border-slate-800 last:border-0">
                            <Text className="text-3xl mr-3">{item.icon}</Text>
                            <View className="flex-1">
                                <View className="flex-row items-center justify-between mb-1">
                                    <Text className="text-text dark:text-white font-semibold">{item.title}</Text>
                                    <View className={`px-2 py-0.5 rounded-full ${item.intensity === 'high' ? 'bg-red-100 dark:bg-red-900/30' :
                                            item.intensity === 'moderate' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                                                'bg-green-100 dark:bg-green-900/30'
                                        }`}>
                                        <Text className={`text-xs font-bold uppercase ${item.intensity === 'high' ? 'text-red-600 dark:text-red-400' :
                                                item.intensity === 'moderate' ? 'text-yellow-600 dark:text-yellow-400' :
                                                    'text-green-600 dark:text-green-400'
                                            }`}>{item.intensity}</Text>
                                    </View>
                                </View>
                                <Text className="text-gray-600 dark:text-gray-400 text-sm">{item.desc}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Self-Care & Lifestyle */}
                <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                    <View className="flex-row items-center mb-4">
                        <Sparkles size={20} color="#FF8E9E" />
                        <Text className="text-text dark:text-white text-lg font-bold ml-2">
                            Self-Care & Lifestyle
                        </Text>
                    </View>

                    {recommendations.selfcare.map((item, index) => (
                        <View key={index} className="flex-row py-3 border-b border-gray-100 dark:border-slate-800 last:border-0">
                            <Text className="text-3xl mr-3">{item.icon}</Text>
                            <View className="flex-1">
                                <Text className="text-text dark:text-white font-semibold mb-1">{item.title}</Text>
                                <Text className="text-gray-600 dark:text-gray-400 text-sm">{item.desc}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Pro Tips */}
                <View className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-6 mb-20">
                    <View className="flex-row items-center mb-3">
                        <Brain size={24} color="white" />
                        <Text className="text-white text-lg font-bold ml-2">Pro Tips</Text>
                    </View>
                    <View className="space-y-2">
                        <Text className="text-white/90 text-sm mb-2">
                            • Listen to your body - these are guidelines, not rules
                        </Text>
                        <Text className="text-white/90 text-sm mb-2">
                            • Track how different foods and activities make you feel
                        </Text>
                        <Text className="text-white/90 text-sm mb-2">
                            • Your cycle is unique - adjust recommendations to fit your needs
                        </Text>
                        <Text className="text-white/90 text-sm">
                            • Consult healthcare providers for personalized advice
                        </Text>
                    </View>
                </View>

                <View className="h-20" />
            </ScrollView>
        </SafeAreaView>
    );
}
