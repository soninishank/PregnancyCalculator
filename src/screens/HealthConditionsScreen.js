import React, { useState, useMemo } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { useCycleStore } from '../store/useCycleStore';
import { AlertCircle, TrendingUp, Heart, Thermometer, Activity, Brain, CheckCircle } from 'lucide-react-native';
import { triggerHaptic } from '../utils/haptics';

const HEALTH_CONDITIONS = [
    {
        id: 'PCOS',
        name: 'PCOS',
        fullName: 'Polycystic Ovary Syndrome',
        icon: '🔬',
        color: '#8B5CF6',
        description: 'Hormonal disorder causing irregular periods and cysts',
        prevalence: 'Affects 1 in 10 women',
        specificSymptoms: ['irregular_periods', 'excess_hair', 'acne', 'weight_gain', 'thinning_hair', 'darkened_skin'],
        trackingTips: [
            'Monitor cycle length variations',
            'Track weight and insulin resistance symptoms',
            'Log facial/body hair growth',
            'Note acne patterns',
            'Track energy levels',
        ],
        lifestyle: {
            diet: ['Low glycemic index foods', 'High fiber', 'Anti-inflammatory foods', 'Limit processed carbs'],
            exercise: ['Regular cardio (30 min/day)', 'Strength training 2-3x/week', 'HIIT for insulin sensitivity'],
            supplements: ['Inositol', 'Vitamin D', 'Omega-3', 'Chromium (consult doctor)'],
        },
        medicalTests: ['Hormone panel (LH, FSH, testosterone)', 'Ultrasound', 'Glucose tolerance test', 'Thyroid function'],
    },
    {
        id: 'Endometriosis',
        name: 'Endometriosis',
        fullName: 'Endometriosis',
        icon: '💢',
        color: '#EF4444',
        description: 'Tissue similar to uterine lining grows outside uterus',
        prevalence: 'Affects 1 in 10 women of reproductive age',
        specificSymptoms: ['severe_cramps', 'chronic_pelvic_pain', 'painful_bowel', 'painful_urination', 'heavy_bleeding', 'fatigue'],
        trackingTips: [
            'Log pain severity and location daily',
            'Track pain during bowel movements/urination',
            'Monitor heavy bleeding episodes',
            'Note pain during intimacy',
            'Track fatigue levels',
        ],
        lifestyle: {
            diet: ['Anti-inflammatory foods', 'Omega-3 rich fish', 'Leafy greens', 'Limit red meat and dairy'],
            exercise: ['Gentle yoga', 'Swimming', 'Walking', 'Avoid high-impact during flares'],
            supplements: ['Omega-3', 'Curcumin', 'Vitamin D', 'Magnesium'],
        },
        medicalTests: ['Pelvic exam', 'Ultrasound', 'MRI', 'Laparoscopy (definitive diagnosis)'],
    },
    {
        id: 'Menopause',
        name: 'Menopause',
        fullName: 'Menopause Transition',
        icon: '🌸',
        color: '#F59E0B',
        description: 'Natural decline in reproductive hormones (typically 45-55)',
        prevalence: 'All women experience this transition',
        specificSymptoms: ['hot_flashes', 'night_sweats', 'mood_changes', 'sleep_problems', 'vaginal_dryness', 'brain_fog'],
        trackingTips: [
            'Track hot flash frequency and severity',
            'Monitor sleep disruptions',
            'Log mood changes',
            'Note vaginal dryness',
            'Track cognitive changes',
        ],
        lifestyle: {
            diet: ['Calcium-rich foods', 'Phytoestrogens (soy)', 'Adequate protein', 'Limit caffeine/alcohol'],
            exercise: ['Weight-bearing exercise', 'Strength training (bone health)', 'Yoga/tai chi', 'Regular cardio'],
            supplements: ['Calcium + Vitamin D', 'Vitamin B complex', 'Black cohosh (consult doctor)'],
        },
        medicalTests: ['FSH levels', 'Estradiol', 'Bone density scan', 'Thyroid function'],
    },
    {
        id: 'PMDD',
        name: 'PMDD',
        fullName: 'Premenstrual Dysphoric Disorder',
        icon: '😔',
        color: '#6366F1',
        description: 'Severe form of PMS affecting mood and daily function',
        prevalence: 'Affects 5-8% of menstruating women',
        specificSymptoms: ['severe_mood_swings', 'depression', 'anxiety', 'irritability', 'difficulty_concentrating', 'fatigue'],
        trackingTips: [
            'Track mood severity (1-10 scale) daily',
            'Log timing relative to period',
            'Monitor sleep quality',
            'Note impact on daily activities',
            'Track symptom-free days (typically after period)',
        ],
        lifestyle: {
            diet: ['Complex carbs', 'Limit salt/sugar', 'Small frequent meals', 'Avoid caffeine luteal phase'],
            exercise: ['Regular aerobic exercise', 'Yoga for stress', 'Outdoor activities', 'Consistency is key'],
            supplements: ['Calcium', 'Vitamin B6', 'Magnesium', 'Omega-3'],
        },
        medicalTests: ['Daily symptom diary (2+ cycles)', 'Thyroid function', 'Mental health assessment'],
    },
];

export default function HealthConditionsScreen() {
    const { healthConditions, symptomLogs } = useCycleStore();
    const [selectedCondition, setSelectedCondition] = useState(
        healthConditions?.[0] ? HEALTH_CONDITIONS.find(c => c.id === healthConditions[0]) : null
    );

    // Analyze tracked symptoms for selected condition
    const conditionAnalysis = useMemo(() => {
        if (!selectedCondition || !symptomLogs || symptomLogs.length === 0) {
            return null;
        }

        const specificSymptoms = selectedCondition.specificSymptoms;
        const trackedSpecific = symptomLogs.filter(log =>
            log.symptoms.some(s => specificSymptoms.includes(s.id))
        );

        return {
            totalLogs: symptomLogs.length,
            conditionSpecificLogs: trackedSpecific.length,
            percentage: Math.round((trackedSpecific.length / symptomLogs.length) * 100),
        };
    }, [selectedCondition, symptomLogs]);

    const handleSelectCondition = (condition) => {
        triggerHaptic('selection');
        setSelectedCondition(condition);
    };

    return (
        <SafeAreaView className="flex-1 bg-background dark:bg-slate-950">
            <ScrollView className="flex-1 p-6 pt-12" showsVerticalScrollIndicator={false}>
                <Text className="text-3xl font-bold text-text dark:text-white mb-2">Health Conditions</Text>
                <Text className="text-gray-600 dark:text-gray-400 mb-6">
                    Specialized tracking and guidance
                </Text>

                {/* Condition Selector */}
                <View className="flex-row mb-6 overflow-hidden">
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
                        {HEALTH_CONDITIONS.map(condition => (
                            <TouchableOpacity
                                key={condition.id}
                                onPress={() => handleSelectCondition(condition)}
                                className={`mr-3 px-5 py-3 rounded-2xl border-2 ${selectedCondition?.id === condition.id
                                        ? 'border-primary bg-primary/10'
                                        : 'border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900'
                                    }`}
                            >
                                <View className="items-center">
                                    <Text className="text-3xl mb-1">{condition.icon}</Text>
                                    <Text className={`text-sm font-bold ${selectedCondition?.id === condition.id
                                            ? 'text-primary'
                                            : 'text-gray-600 dark:text-gray-400'
                                        }`}>
                                        {condition.name}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {selectedCondition && (
                    <>
                        {/* Condition Overview */}
                        <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                            <View className="flex-row items-start mb-4">
                                <Text className="text-4xl mr-4">{selectedCondition.icon}</Text>
                                <View className="flex-1">
                                    <Text className="text-2xl font-bold text-text dark:text-white mb-1">
                                        {selectedCondition.fullName}
                                    </Text>
                                    <Text className="text-gray-600 dark:text-gray-400 text-sm">
                                        {selectedCondition.prevalence}
                                    </Text>
                                </View>
                            </View>
                            <Text className="text-text dark:text-white leading-6">
                                {selectedCondition.description}
                            </Text>
                        </View>

                        {/* Tracking Stats */}
                        {conditionAnalysis && (
                            <View className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-6 mb-6">
                                <View className="flex-row items-center mb-3">
                                    <TrendingUp size={24} color="white" />
                                    <Text className="text-white text-lg font-bold ml-2">Your Tracking</Text>
                                </View>
                                <View className="bg-white/20 rounded-2xl p-4">
                                    <View className="flex-row justify-between mb-2">
                                        <Text className="text-white/90">Total logs:</Text>
                                        <Text className="text-white font-bold">{conditionAnalysis.totalLogs}</Text>
                                    </View>
                                    <View className="flex-row justify-between mb-2">
                                        <Text className="text-white/90">Condition-specific:</Text>
                                        <Text className="text-white font-bold">{conditionAnalysis.conditionSpecificLogs}</Text>
                                    </View>
                                    <View className="flex-row justify-between">
                                        <Text className="text-white/90">Tracking rate:</Text>
                                        <Text className="text-white font-bold">{conditionAnalysis.percentage}%</Text>
                                    </View>
                                </View>
                            </View>
                        )}

                        {/* Tracking Tips */}
                        <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                            <View className="flex-row items-center mb-4">
                                <CheckCircle size={20} color="#10B981" />
                                <Text className="text-text dark:text-white text-lg font-bold ml-2">
                                    What to Track
                                </Text>
                            </View>
                            {selectedCondition.trackingTips.map((tip, index) => (
                                <View key={index} className="flex-row py-2">
                                    <Text className="text-primary mr-2">•</Text>
                                    <Text className="text-text dark:text-white flex-1">{tip}</Text>
                                </View>
                            ))}
                        </View>

                        {/* Lifestyle Recommendations */}
                        <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                            <View className="flex-row items-center mb-4">
                                <Heart size={20} color="#FF8E9E" />
                                <Text className="text-text dark:text-white text-lg font-bold ml-2">
                                    Lifestyle Management
                                </Text>
                            </View>

                            {/* Diet */}
                            <View className="mb-4">
                                <Text className="text-text dark:text-white font-semibold mb-2">🥗 Diet</Text>
                                {selectedCondition.lifestyle.diet.map((item, index) => (
                                    <View key={index} className="flex-row py-1">
                                        <Text className="text-green-600 dark:text-green-400 mr-2">✓</Text>
                                        <Text className="text-gray-600 dark:text-gray-400 flex-1">{item}</Text>
                                    </View>
                                ))}
                            </View>

                            {/* Exercise */}
                            <View className="mb-4">
                                <Text className="text-text dark:text-white font-semibold mb-2">💪 Exercise</Text>
                                {selectedCondition.lifestyle.exercise.map((item, index) => (
                                    <View key={index} className="flex-row py-1">
                                        <Text className="text-green-600 dark:text-green-400 mr-2">✓</Text>
                                        <Text className="text-gray-600 dark:text-gray-400 flex-1">{item}</Text>
                                    </View>
                                ))}
                            </View>

                            {/* Supplements */}
                            <View>
                                <Text className="text-text dark:text-white font-semibold mb-2">💊 Supplements</Text>
                                {selectedCondition.lifestyle.supplements.map((item, index) => (
                                    <View key={index} className="flex-row py-1">
                                        <Text className="text-blue-600 dark:text-blue-400 mr-2">•</Text>
                                        <Text className="text-gray-600 dark:text-gray-400 flex-1">{item}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>

                        {/* Medical Tests */}
                        <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                            <View className="flex-row items-center mb-4">
                                <Activity size={20} color="#FF8E9E" />
                                <Text className="text-text dark:text-white text-lg font-bold ml-2">
                                    Recommended Tests
                                </Text>
                            </View>
                            {selectedCondition.medicalTests.map((test, index) => (
                                <View key={index} className="bg-gray-50 dark:bg-slate-800 rounded-2xl p-3 mb-2">
                                    <Text className="text-text dark:text-white">{test}</Text>
                                </View>
                            ))}
                            <View className="mt-4 bg-blue-50 dark:bg-blue-900/20 p-4 rounded-2xl border border-blue-200 dark:border-blue-800">
                                <Text className="text-blue-800 dark:text-blue-200 text-sm">
                                    💡 Bring your app data to appointments for better diagnosis and treatment planning
                                </Text>
                            </View>
                        </View>

                        {/* Disclaimer */}
                        <View className="bg-yellow-50 dark:bg-yellow-900/20 rounded-3xl p-6 border border-yellow-200 dark:border-yellow-800 mb-20">
                            <View className="flex-row items-start">
                                <AlertCircle size={20} color="#F59E0B" className="mt-0.5" />
                                <View className="flex-1 ml-3">
                                    <Text className="text-yellow-800 dark:text-yellow-200 font-bold mb-2">
                                        Medical Disclaimer
                                    </Text>
                                    <Text className="text-yellow-700 dark:text-yellow-300 text-sm">
                                        This information is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult your healthcare provider about your specific condition.
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </>
                )}

                <View className="h-20" />
            </ScrollView>
        </SafeAreaView>
    );
}
