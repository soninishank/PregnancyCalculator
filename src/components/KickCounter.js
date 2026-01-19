import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Modal, SafeAreaView } from 'react-native';
import { X, Play, Pause, RotateCcw, Check } from 'lucide-react-native';
import { triggerHaptic } from '../utils/haptics';

export default function KickCounter({ visible, onClose, onSave }) {
    const [isRunning, setIsRunning] = useState(false);
    const [kicks, setKicks] = useState([]);
    const [startTime, setStartTime] = useState(null);
    const [elapsedTime, setElapsedTime] = useState(0);

    useEffect(() => {
        let interval;
        if (isRunning) {
            interval = setInterval(() => {
                setElapsedTime(Date.now() - startTime);
            }, 100);
        }
        return () => clearInterval(interval);
    }, [isRunning, startTime]);

    const handleStart = () => {
        triggerHaptic('impactMedium');
        setStartTime(Date.now());
        setIsRunning(true);
    };

    const handlePause = () => {
        triggerHaptic('impactMedium');
        setIsRunning(false);
    };

    const handleKick = () => {
        triggerHaptic('impactHeavy');
        const now = Date.now();
        setKicks(prev => [...prev, {
            time: now,
            elapsed: isRunning ? (now - startTime) : elapsedTime
        }]);
    };

    const handleReset = () => {
        triggerHaptic('impactMedium');
        setIsRunning(false);
        setKicks([]);
        setStartTime(null);
        setElapsedTime(0);
    };

    const handleSave = () => {
        triggerHaptic('notificationSuccess');
        onSave({
            count: kicks.length,
            duration: elapsedTime,
            kicks: kicks,
            timestamp: Date.now()
        });
    };

    const formatTime = (ms) => {
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    const timeTo10Kicks = kicks.length >= 10 ? kicks[9].elapsed : null;

    return (
        <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
            <SafeAreaView className="flex-1 bg-background dark:bg-slate-950">
                {/* Header */}
                <View className="flex-row justify-between items-center p-6 border-b border-gray-200 dark:border-slate-800">
                    <TouchableOpacity onPress={onClose}>
                        <X color="#4A4A4A" size={24} />
                    </TouchableOpacity>
                    <Text className="text-xl font-bold text-text dark:text-white">Kick Counter</Text>
                    <TouchableOpacity onPress={handleReset}>
                        <RotateCcw color="#FF8E9E" size={24} />
                    </TouchableOpacity>
                </View>

                <View className="flex-1 p-6">
                    {/* Timer Display */}
                    <View className="items-center mb-8">
                        <Text className="text-gray-500 dark:text-gray-400 text-sm mb-2">Time Elapsed</Text>
                        <Text className="text-6xl font-black text-text dark:text-white">
                            {formatTime(elapsedTime)}
                        </Text>
                    </View>

                    {/* Kick Count Display */}
                    <View className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-3xl p-8 mb-8 items-center">
                        <Text className="text-white/80 text-lg mb-2">Total Kicks</Text>
                        <Text className="text-white text-8xl font-black">{kicks.length}</Text>
                        {kicks.length >= 10 && (
                            <View className="mt-4 bg-white/20 px-6 py-3 rounded-full">
                                <Text className="text-white font-bold">
                                    ✅ 10 kicks in {formatTime(timeTo10Kicks)}
                                </Text>
                            </View>
                        )}
                    </View>

                    {/* Control Buttons */}
                    <View className="flex-row mb-6">
                        {!isRunning && elapsedTime === 0 && (
                            <TouchableOpacity
                                onPress={handleStart}
                                className="flex-1 bg-primary py-6 rounded-2xl items-center"
                            >
                                <Play size={32} color="white" />
                                <Text className="text-white font-bold text-lg mt-2">Start Timer</Text>
                            </TouchableOpacity>
                        )}

                        {isRunning && (
                            <TouchableOpacity
                                onPress={handlePause}
                                className="flex-1 bg-gray-500 py-6 rounded-2xl items-center mr-2"
                            >
                                <Pause size={32} color="white" />
                                <Text className="text-white font-bold text-lg mt-2">Pause</Text>
                            </TouchableOpacity>
                        )}

                        {(isRunning || elapsedTime > 0) && (
                            <TouchableOpacity
                                onPress={handleKick}
                                className="flex-1 bg-primary py-6 rounded-2xl items-center ml-2"
                            >
                                <Text className="text-white text-5xl mb-2">👶</Text>
                                <Text className="text-white font-bold text-lg">Felt a Kick!</Text>
                            </TouchableOpacity>
                        )}
                    </View>

                    {/* Recent Kicks */}
                    {kicks.length > 0 && (
                        <View className="bg-white dark:bg-slate-900 rounded-2xl p-4 mb-6 border border-gray-200 dark:border-slate-800">
                            <Text className="text-text dark:text-white font-bold mb-3">Recent Kicks</Text>
                            <View className="flex-row flex-wrap">
                                {kicks.slice(-10).reverse().map((kick, index) => (
                                    <View
                                        key={index}
                                        className="bg-primary/10 px-3 py-2 rounded-full mr-2 mb-2"
                                    >
                                        <Text className="text-primary font-semibold text-sm">
                                            {formatTime(kick.elapsed)}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    )}

                    {/* Info */}
                    <View className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-4 border border-blue-200 dark:border-blue-800">
                        <Text className="text-blue-800 dark:text-blue-200 text-sm font-semibold mb-2">
                            💡 Kick Counting Tips
                        </Text>
                        <Text className="text-blue-700 dark:text-blue-300 text-sm mb-1">
                            • Count kicks when baby is usually active (often after meals)
                        </Text>
                        <Text className="text-blue-700 dark:text-blue-300 text-sm mb-1">
                            • You should feel 10 kicks within 2 hours
                        </Text>
                        <Text className="text-blue-700 dark:text-blue-300 text-sm">
                            • Contact your healthcare provider if movements seem unusual
                        </Text>
                    </View>

                    <View className="flex-1" />

                    {/* Save Button */}
                    {kicks.length > 0 && (
                        <TouchableOpacity
                            onPress={handleSave}
                            className="bg-green-500 py-5 rounded-2xl items-center flex-row justify-center"
                        >
                            <Check size={24} color="white" />
                            <Text className="text-white font-bold text-lg ml-2">
                                Save Session ({kicks.length} kicks)
                            </Text>
                        </TouchableOpacity>
                    )}
                </View>
            </SafeAreaView>
        </Modal>
    );
}
