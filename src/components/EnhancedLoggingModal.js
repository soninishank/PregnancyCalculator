import React, { useState } from 'react';
import {
    View, Text, TouchableOpacity, ScrollView, Modal, SafeAreaView,
    TextInput, Dimensions, Platform
} from 'react-native';
import {
    X, Check, Thermometer, AlertCircle, Droplet, Activity, Moon,
    Heart, Apple, Scale, Camera, Mic
} from 'lucide-react-native';
import { triggerHaptic } from '../utils/haptics';
import { useCycleStore } from '../store/useCycleStore';
import { format } from 'date-fns';
import {
    ALL_SYMPTOMS, MOODS, FLOW_INTENSITY, MUCUS_TYPES,
    EXERCISE_TYPES, SLEEP_DISTURBANCES, COMMON_CRAVINGS,
    PROTECTION_METHODS, PREGNANCY_SYMPTOMS, getSymptomsByCategory
} from '../utils/trackingConstants';

const { width } = Dimensions.get('window');

// Tab configuration
const TABS = [
    { id: 'period', label: 'Period', icon: Droplet },
    { id: 'symptoms', label: 'Symptoms', icon: AlertCircle },
    { id: 'mood', label: 'Mood', icon: Heart },
    { id: 'body', label: 'Body', icon: Activity },
    { id: 'lifestyle', label: 'Lifestyle', icon: Apple },
    { id: 'fertility', label: 'Fertility', icon: Thermometer },
    { id: 'notes', label: 'Notes', icon: Mic },
];

export default function EnhancedLoggingModal({ visible, onClose, selectedDate = new Date() }) {
    const {
        appMode,
        addSymptomLog,
        addMoodLog,
        addSleepLog,
        addExerciseLog,
        addWaterIntake,
        addWeightLog,
        addBBTLog,
        addMucusLog,
        addNote,
        incrementLogStreak
    } = useCycleStore();

    const [activeTab, setActiveTab] = useState('period');
    const dateStr = format(selectedDate, 'yyyy-MM-dd');

    // ===== PERIOD TAB =====
    const [flowIntensity, setFlowIntensity] = useState(null);
    const [flowColor, setFlowColor] = useState(null);
    const [clots, setClots] = useState(false);

    // ===== SYMPTOMS TAB =====
    const [selectedSymptoms, setSelectedSymptoms] = useState({});
    const [symptomCategory, setSymptomCategory] = useState('pain');

    // ===== MOOD TAB =====
    const [selectedMood, setSelectedMood] = useState(null);
    const [moodIntensity, setMoodIntensity] = useState(5);
    const [moodNotes, setMoodNotes] = useState('');

    // ===== BODY TAB =====
    const [weight, setWeight] = useState('');
    const [weightUnit, setWeightUnit] = useState('kg');
    const [energy, setEnergy] = useState(5);
    const [skinCondition, setSkinCondition] = useState({ acne: 0, oiliness: 0 });

    // ===== LIFESTYLE TAB =====
    const [sleep, setSleep] = useState({ hours: 7, quality: 5, disturbances: [] });
    const [exercise, setExercise] = useState({ type: null, duration: 30, intensity: 5 });
    const [water, setWater] = useState(8); // glasses
    const [cravings, setCravings] = useState([]);
    const [intimacy, setIntimacy] = useState({ active: false, protection: null, libido: 5 });

    // ===== FERTILITY TAB =====
    const [bbt, setBbt] = useState('');
    const [mucusType, setMucusType] = useState(null);
    const [cervixData, setCervixData] = useState(null);
    const [ovulationTest, setOvulationTest] = useState(null);

    // ===== NOTES TAB =====
    const [notes, setNotes] = useState('');

    const toggleSymptom = (symptomId) => {
        triggerHaptic('selection');
        setSelectedSymptoms(prev => {
            const newSymptoms = { ...prev };
            if (newSymptoms[symptomId]) {
                delete newSymptoms[symptomId];
            } else {
                newSymptoms[symptomId] = 5; // Default severity
            }
            return newSymptoms;
        });
    };

    const updateSymptomSeverity = (symptomId, severity) => {
        setSelectedSymptoms(prev => ({
            ...prev,
            [symptomId]: severity
        }));
    };

    const toggleCraving = (cravingId) => {
        triggerHaptic('selection');
        setCravings(prev =>
            prev.includes(cravingId) ? prev.filter(c => c !== cravingId) : [...prev, cravingId]
        );
    };

    const handleSave = () => {
        triggerHaptic('notificationSuccess');

        // Save symptoms
        if (Object.keys(selectedSymptoms).length > 0) {
            const symptomArray = Object.entries(selectedSymptoms).map(([id, severity]) => ({
                id,
                severity
            }));
            addSymptomLog(dateStr, symptomArray);
        }

        // Save mood
        if (selectedMood) {
            addMoodLog(dateStr, selectedMood, moodIntensity, moodNotes);
        }

        // Save sleep
        if (sleep.hours > 0) {
            addSleepLog(dateStr, sleep.hours, sleep.quality, sleep.disturbances);
        }

        // Save exercise
        if (exercise.type) {
            addExerciseLog(dateStr, exercise.type, exercise.duration, exercise.intensity);
        }

        // Save water
        if (water > 0) {
            addWaterIntake(dateStr, water);
        }

        // Save weight
        if (weight) {
            addWeightLog(dateStr, parseFloat(weight), weightUnit);
        }

        // Save BBT
        if (bbt && appMode === 'TTC') {
            addBBTLog(dateStr, parseFloat(bbt));
        }

        // Save mucus
        if (mucusType && appMode === 'TTC') {
            addMucusLog(dateStr, mucusType);
        }

        // Save notes
        if (notes.trim()) {
            addNote(dateStr, notes);
        }

        // Increment streak
        incrementLogStreak();

        onClose();
    };

    const renderPeriodTab = () => (
        <ScrollView className="flex-1 p-6">
            <Text className="text-lg font-bold text-text dark:text-white mb-4">Flow Intensity</Text>
            <View className="flex-row flex-wrap mb-8">
                {FLOW_INTENSITY.map(flow => (
                    <TouchableOpacity
                        key={flow.id}
                        onPress={() => { triggerHaptic('selection'); setFlowIntensity(flow.id); }}
                        className={`mr-3 mb-3 px-6 py-4 rounded-2xl border-2 ${flowIntensity === flow.id ? 'border-primary bg-primary/10' : 'border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900'
                            }`}
                        style={{ minWidth: '28%' }}
                    >
                        <Text className={`text-xl mb-1 ${flowIntensity === flow.id ? 'opacity-100' : 'opacity-50'}`} style={{ color: flow.color }}>
                            {flow.icon}
                        </Text>
                        <Text className={`text-sm font-bold ${flowIntensity === flow.id ? 'text-primary' : 'text-gray-600 dark:text-gray-400'}`}>
                            {flow.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text className="text-lg font-bold text-text dark:text-white mb-4">Additional Details</Text>
            <TouchableOpacity
                onPress={() => { triggerHaptic('selection'); setClots(!clots); }}
                className={`p-4 rounded-2xl mb-4 border-2 ${clots ? 'border-primary bg-primary/10' : 'border-gray-200 dark:border-slate-700'}`}
            >
                <Text className="text-text dark:text-white font-medium">Blood Clots Present</Text>
            </TouchableOpacity>
        </ScrollView>
    );

    const renderSymptomsTab = () => {
        const categorySymptoms = getSymptomsByCategory(symptomCategory);

        return (
            <View className="flex-1">
                {/* Category Tabs */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} className="border-b border-gray-200 dark:border-slate-800">
                    {['pain', 'digestive', 'skin', 'mental', 'physical', 'other'].map(cat => (
                        <TouchableOpacity
                            key={cat}
                            onPress={() => { triggerHaptic('selection'); setSymptomCategory(cat); }}
                            className={`px-6 py-3 ${symptomCategory === cat ? 'border-b-2 border-primary' : ''}`}
                        >
                            <Text className={`font-bold capitalize ${symptomCategory === cat ? 'text-primary' : 'text-gray-500'}`}>
                                {cat}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                <ScrollView className="flex-1 p-6">
                    <Text className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                        Tap to select, then adjust severity slider
                    </Text>
                    {categorySymptoms.map(symptom => {
                        const isSelected = selectedSymptoms[symptom.id] !== undefined;
                        const severity = selectedSymptoms[symptom.id] || 5;

                        return (
                            <View key={symptom.id} className="mb-6">
                                <TouchableOpacity
                                    onPress={() => toggleSymptom(symptom.id)}
                                    className={`flex-row items-center justify-between p-4 rounded-2xl mb-2 border-2 ${isSelected ? 'border-primary bg-primary/10' : 'border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900'
                                        }`}
                                >
                                    <View className="flex-row items-center flex-1">
                                        <Text className="text-2xl mr-3">{symptom.icon}</Text>
                                        <Text className={`text-base font-semibold ${isSelected ? 'text-primary' : 'text-text dark:text-white'}`}>
                                            {symptom.label}
                                        </Text>
                                    </View>
                                    {isSelected && (
                                        <View className="px-3 py-1 bg-primary rounded-full">
                                            <Text className="text-white font-bold">{severity}/10</Text>
                                        </View>
                                    )}
                                </TouchableOpacity>

                                {/* Severity Slider */}
                                {isSelected && (
                                    <View className="px-4">
                                        <View className="flex-row justify-between mb-2">
                                            <Text className="text-xs text-gray-500">Mild</Text>
                                            <Text className="text-xs text-gray-500">Moderate</Text>
                                            <Text className="text-xs text-gray-500">Severe</Text>
                                        </View>
                                        <View className="flex-row">
                                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(level => (
                                                <TouchableOpacity
                                                    key={level}
                                                    onPress={() => { triggerHaptic('selection'); updateSymptomSeverity(symptom.id, level); }}
                                                    className={`flex-1 h-8 mx-0.5 rounded ${severity >= level ? 'bg-primary' : 'bg-gray-200 dark:bg-slate-700'}`}
                                                    style={{ opacity: severity >= level ? 1 : 0.3 }}
                                                />
                                            ))}
                                        </View>
                                    </View>
                                )}
                            </View>
                        );
                    })}
                </ScrollView>
            </View>
        );
    };

    const renderMoodTab = () => (
        <ScrollView className="flex-1 p-6">
            <Text className="text-lg font-bold text-text dark:text-white mb-4">How are you feeling?</Text>
            <View className="flex-row flex-wrap mb-8">
                {MOODS.map(mood => (
                    <TouchableOpacity
                        key={mood.id}
                        onPress={() => { triggerHaptic('selection'); setSelectedMood(mood.id); }}
                        className={`mr-3 mb-3 p-4 rounded-3xl items-center justify-center border-2 ${selectedMood === mood.id ? 'border-primary bg-primary/10' : 'border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900'
                            }`}
                        style={{ width: (width - 72) / 3 }}
                    >
                        <Text className="text-3xl mb-1">{mood.icon}</Text>
                        <Text className="text-xs font-semibold text-center text-text dark:text-gray-400">
                            {mood.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {selectedMood && (
                <>
                    <Text className="text-base font-bold text-text dark:text-white mb-2">
                        Intensity: {moodIntensity}/10
                    </Text>
                    <View className="flex-row mb-6">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(level => (
                            <TouchableOpacity
                                key={level}
                                onPress={() => { triggerHaptic('selection'); setMoodIntensity(level); }}
                                className={`flex-1 h-10 mx-0.5 rounded ${moodIntensity >= level ? 'bg-primary' : 'bg-gray-200 dark:bg-slate-700'}`}
                            />
                        ))}
                    </View>

                    <Text className="text-base font-bold text-text dark:text-white mb-2">Notes (optional)</Text>
                    <TextInput
                        className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 text-text dark:text-white mb-4"
                        placeholder="What's on your mind..."
                        placeholderTextColor="#94a3b8"
                        multiline
                        numberOfLines={4}
                        value={moodNotes}
                        onChangeText={setMoodNotes}
                        textAlignVertical="top"
                    />
                </>
            )}
        </ScrollView>
    );

    const renderBodyTab = () => (
        <ScrollView className="flex-1 p-6">
            <Text className="text-lg font-bold text-text dark:text-white mb-4">Weight</Text>
            <View className="flex-row mb-6">
                <TextInput
                    className="flex-1 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 text-text dark:text-white mr-2"
                    placeholder="Enter weight"
                    placeholderTextColor="#94a3b8"
                    keyboardType="numeric"
                    value={weight}
                    onChangeText={setWeight}
                />
                <TouchableOpacity
                    onPress={() => setWeightUnit(weightUnit === 'kg' ? 'lbs' : 'kg')}
                    className="bg-primary px-6 py-4 rounded-2xl justify-center"
                >
                    <Text className="text-white font-bold">{weightUnit}</Text>
                </TouchableOpacity>
            </View>

            <Text className="text-lg font-bold text-text dark:text-white mb-2">Energy Level: {energy}/10</Text>
            <View className="flex-row mb-6">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(level => (
                    <TouchableOpacity
                        key={level}
                        onPress={() => { triggerHaptic('selection'); setEnergy(level); }}
                        className={`flex-1 h-10 mx-0.5 rounded ${energy >= level ? 'bg-primary' : 'bg-gray-200 dark:bg-slate-700'}`}
                    />
                ))}
            </View>

            <Text className="text-lg font-bold text-text dark:text-white mb-2">Skin - Acne: {skinCondition.acne}/10</Text>
            <View className="flex-row mb-4">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(level => (
                    <TouchableOpacity
                        key={level}
                        onPress={() => { triggerHaptic('selection'); setSkinCondition(prev => ({ ...prev, acne: level })); }}
                        className={`flex-1 h-10 mx-0.5 rounded ${skinCondition.acne >= level ? 'bg-primary' : 'bg-gray-200 dark:bg-slate-700'}`}
                    />
                ))}
            </View>

            <Text className="text-lg font-bold text-text dark:text-white mb-2">Skin - Oiliness: {skinCondition.oiliness}/10</Text>
            <View className="flex-row mb-6">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(level => (
                    <TouchableOpacity
                        key={level}
                        onPress={() => { triggerHaptic('selection'); setSkinCondition(prev => ({ ...prev, oiliness: level })); }}
                        className={`flex-1 h-10 mx-0.5 rounded ${skinCondition.oiliness >= level ? 'bg-primary' : 'bg-gray-200 dark:bg-slate-700'}`}
                    />
                ))}
            </View>
        </ScrollView>
    );

    const renderLifestyleTab = () => (
        <ScrollView className="flex-1 p-6">
            {/* Sleep */}
            <Text className="text-lg font-bold text-text dark:text-white mb-4">💤 Sleep</Text>
            <TextInput
                className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 text-text dark:text-white mb-2"
                placeholder="Hours slept"
                placeholderTextColor="#94a3b8"
                keyboardType="numeric"
                value={sleep.hours.toString()}
                onChangeText={(val) => setSleep(prev => ({ ...prev, hours: parseFloat(val) || 0 }))}
            />
            <Text className="text-sm font-bold text-text dark:text-white mb-2">Quality: {sleep.quality}/10</Text>
            <View className="flex-row mb-6">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(level => (
                    <TouchableOpacity
                        key={level}
                        onPress={() => { triggerHaptic('selection'); setSleep(prev => ({ ...prev, quality: level })); }}
                        className={`flex-1 h-8 mx-0.5 rounded ${sleep.quality >= level ? 'bg-primary' : 'bg-gray-200 dark:bg-slate-700'}`}
                    />
                ))}
            </View>

            {/* Exercise */}
            <Text className="text-lg font-bold text-text dark:text-white mb-4">💪 Exercise</Text>
            <View className="flex-row flex-wrap mb-4">
                {EXERCISE_TYPES.map(ex => (
                    <TouchableOpacity
                        key={ex.id}
                        onPress={() => { triggerHaptic('selection'); setExercise(prev => ({ ...prev, type: ex.id })); }}
                        className={`mr-2 mb-2 px-4 py-2 rounded-full border ${exercise.type === ex.id ? 'bg-primary border-primary' : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700'
                            }`}
                    >
                        <Text className={`${exercise.type === ex.id ? 'text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                            {ex.icon} {ex.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Water */}
            <Text className="text-lg font-bold text-text dark:text-white mb-4">💧 Water Intake: {water} glasses</Text>
            <View className="flex-row flex-wrap mb-6">
                {[0, 2, 4, 6, 8, 10, 12].map(glasses => (
                    <TouchableOpacity
                        key={glasses}
                        onPress={() => { triggerHaptic('selection'); setWater(glasses); }}
                        className={`mr-2 mb-2 px-6 py-3 rounded-2xl border-2 ${water === glasses ? 'bg-primary border-primary' : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700'
                            }`}
                    >
                        <Text className={`font-bold ${water === glasses ? 'text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                            {glasses}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Cravings */}
            <Text className="text-lg font-bold text-text dark:text-white mb-4">🍫 Food Cravings</Text>
            <View className="flex-row flex-wrap mb-6">
                {COMMON_CRAVINGS.map(craving => (
                    <TouchableOpacity
                        key={craving.id}
                        onPress={() => toggleCraving(craving.id)}
                        className={`mr-2 mb-2 px-4 py-2 rounded-full border ${cravings.includes(craving.id) ? 'bg-primary border-primary' : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700'
                            }`}
                    >
                        <Text className={`${cravings.includes(craving.id) ? 'text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                            {craving.icon} {craving.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </ScrollView>
    );

    const renderFertilityTab = () => (
        <ScrollView className="flex-1 p-6">
            <Text className="text-lg font-bold text-text dark:text-white mb-4">🌡️ Basal Body Temperature</Text>
            <TextInput
                className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 text-text dark:text-white mb-6"
                placeholder="98.6°F or 37.0°C"
                placeholderTextColor="#94a3b8"
                keyboardType="decimal-pad"
                value={bbt}
                onChangeText={setBbt}
            />

            <Text className="text-lg font-bold text-text dark:text-white mb-4">💧 Cervical Mucus</Text>
            <View className="mb-6">
                {MUCUS_TYPES.map(type => (
                    <TouchableOpacity
                        key={type.id}
                        onPress={() => { triggerHaptic('selection'); setMucusType(type.id); }}
                        className={`p-4 rounded-2xl mb-3 border-2 ${mucusType === type.id ? 'border-primary bg-primary/10' : 'border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900'
                            }`}
                    >
                        <View className="flex-row items-center justify-between">
                            <View className="flex-1">
                                <Text className={`text-base font-bold mb-1 ${mucusType === type.id ? 'text-primary' : 'text-text dark:text-white'}`}>
                                    {type.icon} {type.label}
                                </Text>
                                <Text className="text-sm text-gray-500 dark:text-gray-400">{type.description}</Text>
                            </View>
                            <View className={`px-3 py-1 rounded-full ${type.fertility === 'peak' ? 'bg-green-500' :
                                    type.fertility === 'high' ? 'bg-yellow-500' :
                                        type.fertility === 'medium' ? 'bg-orange-500' : 'bg-gray-400'
                                }`}>
                                <Text className="text-white text-xs font-bold uppercase">{type.fertility}</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                ))}
            </View>

            {appMode !== 'TTC' && (
                <View className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-2xl border border-yellow-200 dark:border-yellow-800">
                    <Text className="text-yellow-800 dark:text-yellow-200 text-sm">
                        💡 Switch to TTC mode in settings to unlock advanced fertility tracking features.
                    </Text>
                </View>
            )}
        </ScrollView>
    );

    const renderNotesTab = () => (
        <ScrollView className="flex-1 p-6">
            <Text className="text-lg font-bold text-text dark:text-white mb-4">📝 Daily Notes</Text>
            <TextInput
                className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 text-text dark:text-white mb-4"
                placeholder="How are you feeling today? Any observations?"
                placeholderTextColor="#94a3b8"
                multiline
                numberOfLines={8}
                value={notes}
                onChangeText={setNotes}
                textAlignVertical="top"
            />

            <TouchableOpacity className="flex-row items-center justify-center bg-gray-100 dark:bg-slate-800 p-4 rounded-2xl mb-4">
                <Camera size={20} color="#FF8E9E" className="mr-2" />
                <Text className="text-gray-600 dark:text-gray-300 font-medium">Add Photos</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center justify-center bg-gray-100 dark:bg-slate-800 p-4 rounded-2xl">
                <Mic size={20} color="#FF8E9E" className="mr-2" />
                <Text className="text-gray-600 dark:text-gray-300 font-medium">Voice Note (Coming Soon)</Text>
            </TouchableOpacity>
        </ScrollView>
    );

    const renderTabContent = () => {
        switch (activeTab) {
            case 'period': return renderPeriodTab();
            case 'symptoms': return renderSymptomsTab();
            case 'mood': return renderMoodTab();
            case 'body': return renderBodyTab();
            case 'lifestyle': return renderLifestyleTab();
            case 'fertility': return renderFertilityTab();
            case 'notes': return renderNotesTab();
            default: return null;
        }
    };

    return (
        <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
            <SafeAreaView className="flex-1 bg-background dark:bg-slate-950">
                {/* Header */}
                <View className="flex-row justify-between items-center p-6 border-b border-gray-200 dark:border-slate-800">
                    <TouchableOpacity onPress={onClose}>
                        <X color="#4A4A4A" size={24} />
                    </TouchableOpacity>
                    <Text className="text-xl font-bold text-text dark:text-white">
                        Log for {format(selectedDate, 'MMM dd')}
                    </Text>
                    <TouchableOpacity onPress={handleSave}>
                        <Check color="#FF8E9E" size={24} />
                    </TouchableOpacity>
                </View>

                {/* Tabs */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    className="border-b border-gray-200 dark:border-slate-800"
                >
                    {TABS.map(tab => {
                        const Icon = tab.icon;
                        return (
                            <TouchableOpacity
                                key={tab.id}
                                onPress={() => { triggerHaptic('selection'); setActiveTab(tab.id); }}
                                className={`px-6 py-4 flex-row items-center ${activeTab === tab.id ? 'border-b-2 border-primary' : ''
                                    }`}
                            >
                                <Icon
                                    size={18}
                                    color={activeTab === tab.id ? '#FF8E9E' : '#9CA3AF'}
                                    className="mr-2"
                                />
                                <Text className={`font-bold ${activeTab === tab.id ? 'text-primary' : 'text-gray-500'
                                    }`}>
                                    {tab.label}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>

                {/* Tab Content */}
                {renderTabContent()}
            </SafeAreaView>
        </Modal>
    );
}
