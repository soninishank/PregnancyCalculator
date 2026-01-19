import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal, SafeAreaView, TextInput } from 'react-native';
import { X, Check, Thermometer, AlertCircle } from 'lucide-react-native';
import { triggerHaptic } from '../utils/haptics';
import { useCycleStore } from '../store/useCycleStore';

const SYMPTOMS = [
    { id: 'cramps', label: 'Cramps', icon: '😫' },
    { id: 'bloating', label: 'Bloating', icon: '🎈' },
    { id: 'headache', label: 'Headache', icon: '🤕' },
    { id: 'acne', label: 'Acne', icon: '✨' },
    { id: 'backache', label: 'Backache', icon: '🦴' },
    { id: 'fatigue', label: 'Fatigue', icon: '😴' },
    { id: 'nausea', label: 'Nausea', icon: '🤢' },
    { id: 'tender_breasts', label: 'Tender Breasts', icon: '👙' },
];

const MOODS = [
    { id: 'happy', label: 'Happy', icon: '😊' },
    { id: 'sensitive', label: 'Sensitive', icon: '🥺' },
    { id: 'irritable', label: 'Irritable', icon: '😠' },
    { id: 'sad', label: 'Sad', icon: '😢' },
    { id: 'calm', label: 'Calm', icon: '😌' },
    { id: 'energetic', label: 'Energetic', icon: '⚡' },
];

const MUCUS_TYPES = [
    { id: 'dry', label: 'Dry' },
    { id: 'sticky', label: 'Sticky' },
    { id: 'creamy', label: 'Creamy' },
    { id: 'eggwhite', label: 'Eggwhite' },
];

const SPECIALIZED_LOGS = [
    { id: 'pcos_flare', label: 'PCOS Flare', icon: '⚠️' },
    { id: 'endo_pain', label: 'Endo Pain', icon: '🔥' },
    { id: 'ovulation_pain', label: 'Mittelschmerz', icon: '⚡' },
];

export default function LoggingModal({ visible, onClose, onSave, initialSection = 'top' }) {
    const { appMode } = useCycleStore();
    const [selectedSymptoms, setSelectedSymptoms] = useState([]);
    const [selectedMood, setSelectedMood] = useState(null);
    const [bbt, setBbt] = useState('');
    const [mucus, setMucus] = useState(null);
    const [specialLogs, setSpecialLogs] = useState([]);

    // Layout refs
    const scrollViewRef = React.useRef(null);
    const [layouts, setLayouts] = useState({});

    // Scroll to section when visible changes
    React.useEffect(() => {
        if (visible && scrollViewRef.current && layouts[initialSection]) {
            setTimeout(() => {
                scrollViewRef.current.scrollTo({
                    y: layouts[initialSection],
                    animated: true
                });
            }, 100);
        }
    }, [visible, initialSection, layouts]);

    const onLayout = (section, event) => {
        setLayouts(prev => ({
            ...prev,
            [section]: event.nativeEvent.layout.y
        }));
    };

    const toggleSymptom = (id) => {
        triggerHaptic('selection');
        setSelectedSymptoms(prev =>
            prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
        );
    };

    const toggleSpecial = (id) => {
        triggerHaptic('selection');
        setSpecialLogs(prev =>
            prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
        );
    };

    const handleSave = () => {
        triggerHaptic('notificationSuccess');
        onSave({
            selectedSymptoms,
            selectedMood,
            bbt: bbt ? parseFloat(bbt) : null,
            mucus,
            specialLogs
        });
    };

    return (
        <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
            <SafeAreaView className="flex-1 bg-background dark:bg-slate-950">
                <View className="flex-row justify-between items-center p-6 border-b border-gray-100 dark:border-slate-800">
                    <TouchableOpacity onPress={onClose}>
                        <X color="#4A4A4A" size={24} />
                    </TouchableOpacity>
                    <Text className="text-xl font-bold text-text dark:text-white">Log Today</Text>
                    <TouchableOpacity onPress={handleSave}>
                        <Check color="#FF8E9E" size={24} />
                    </TouchableOpacity>
                </View>

                <ScrollView
                    ref={scrollViewRef}
                    className="p-6"
                >
                    {/* TTC Section */}
                    {appMode === 'TTC' && (
                        <View
                            onLayout={(e) => onLayout('ttc', e)}
                            className="mb-8 p-6 bg-accent/5 rounded-3xl border border-accent/10"
                        >
                            <View className="flex-row items-center mb-4">
                                <Thermometer size={20} color="#7C4DFF" />
                                <Text className="ml-2 text-lg font-bold text-text dark:text-white">Fertility (TTC)</Text>
                            </View>

                            <Text className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-widest">Basal Temperature</Text>
                            <TextInput
                                className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-100 dark:border-slate-800 text-lg mb-6 text-text dark:text-white"
                                placeholder="98.6°F"
                                placeholderTextColor="#94a3b8"
                                keyboardType="numeric"
                                value={bbt}
                                onChangeText={setBbt}
                            />

                            <Text className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-widest">Cervical Mucus</Text>
                            <View className="flex-row flex-wrap">
                                {MUCUS_TYPES.map(type => (
                                    <TouchableOpacity
                                        key={type.id}
                                        onPress={() => { triggerHaptic('selection'); setMucus(type.id); }}
                                        className={`mr-2 mb-2 px-4 py-2 rounded-full border ${mucus === type.id ? 'bg-accent border-accent' : 'bg-transparent border-gray-200 dark:border-slate-700'}`}
                                    >
                                        <Text className={`font-bold ${mucus === type.id ? 'text-white' : 'text-gray-500'}`}>{type.label}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    )}

                    {/* Mood selection */}
                    <View onLayout={(e) => onLayout('mood', e)}>
                        <Text className="text-lg font-bold text-text dark:text-white mb-4">How are you feeling?</Text>
                        <View className="flex-row flex-wrap mb-8">
                            {MOODS.map((mood) => (
                                <TouchableOpacity
                                    key={mood.id}
                                    onPress={() => {
                                        triggerHaptic('selection');
                                        setSelectedMood(mood.id);
                                    }}
                                    className={`mr-3 mb-3 p-4 rounded-3xl items-center justify-center border-2 ${selectedMood === mood.id ? 'border-primary bg-primary/10' : 'border-gray-50 bg-white dark:bg-slate-900 dark:border-slate-800'
                                        }`}
                                    style={{ width: '30%' }}
                                >
                                    <Text className="text-2xl mb-1">{mood.icon}</Text>
                                    <Text className="text-xs font-semibold text-text dark:text-gray-400">{mood.label}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* Specialized Section */}
                    <View className="mb-8">
                        <View className="flex-row items-center mb-4">
                            <AlertCircle size={20} color="#FF8E9E" />
                            <Text className="ml-2 text-lg font-bold text-text dark:text-white">Condition Logs</Text>
                        </View>
                        <View className="flex-row flex-wrap">
                            {SPECIALIZED_LOGS.map(log => (
                                <TouchableOpacity
                                    key={log.id}
                                    onPress={() => toggleSpecial(log.id)}
                                    className={`mr-3 mb-3 px-5 py-3 rounded-2xl flex-row items-center border-2 ${specialLogs.includes(log.id) ? 'border-primary bg-primary/10' : 'border-gray-50 bg-white dark:bg-slate-900 dark:border-slate-800'}`}
                                >
                                    <Text className="mr-2">{log.icon}</Text>
                                    <Text className="font-bold text-text dark:text-gray-300">{log.label}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* Symptom selection */}
                    <View onLayout={(e) => onLayout('symptoms', e)}>
                        <Text className="text-lg font-bold text-text dark:text-white mb-4">Other symptoms?</Text>
                        <View className="flex-row flex-wrap">
                            {SYMPTOMS.map((symptom) => (
                                <TouchableOpacity
                                    key={symptom.id}
                                    onPress={() => toggleSymptom(symptom.id)}
                                    className={`mr-3 mb-3 px-6 py-4 rounded-full flex-row items-center border-2 ${selectedSymptoms.includes(symptom.id) ? 'border-primary bg-primary/10' : 'border-gray-50 bg-white dark:bg-slate-900 dark:border-slate-800'
                                        }`}
                                >
                                    <Text className="text-lg mr-2">{symptom.icon}</Text>
                                    <Text className="font-semibold text-text dark:text-gray-300">{symptom.label}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <View className="h-20" />
                </ScrollView>
            </SafeAreaView>
        </Modal>
    );
}
