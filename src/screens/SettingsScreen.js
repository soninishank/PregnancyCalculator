import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, Switch, TextInput } from 'react-native';
import { useCycleStore } from '../store/useCycleStore';
import { ChevronRight, Bell, Lock, Moon, Globe, Database, Share2, Heart, Info } from 'lucide-react-native';
import { triggerHaptic } from '../utils/haptics';
import { format } from 'date-fns';

export default function SettingsScreen() {
    const {
        settings,
        updateSettings,
        healthConditions,
        birthControlMethod,
        appMode,
        setAppMode,
        resetData,
        exportData
    } = useCycleStore();

    const [localSettings, setLocalSettings] = useState(settings);

    const handleToggle = (key, value) => {
        triggerHaptic('selection');
        const newSettings = { ...localSettings, [key]: value };
        setLocalSettings(newSettings);
        updateSettings(newSettings);
    };

    const handleExportData = () => {
        const data = exportData();
        // TODO: Implement proper data export to encrypted file
        // For now, data export is prepared but not yet implemented
        // This would use expo-sharing and expo-file-system in production
        triggerHaptic('notificationSuccess');
    };

    const handleResetAll = () => {
        triggerHaptic('notificationWarning');
        // Show confirmation dialog
        resetData();
    };

    const modes = [
        { id: 'PERIOD', label: 'Period Tracking', icon: '🩸' },
        { id: 'TTC', label: 'Trying to Conceive', icon: '💕' },
        { id: 'PREGNANCY', label: 'Pregnancy', icon: '🤰' },
    ];

    return (
        <SafeAreaView className="flex-1 bg-background dark:bg-slate-950">
            <ScrollView className="flex-1 p-6 pt-12" showsVerticalScrollIndicator={false}>
                <Text className="text-3xl font-bold text-text dark:text-white mb-6">Settings</Text>

                {/* App Mode */}
                <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                    <Text className="text-lg font-bold text-text dark:text-white mb-4">App Mode</Text>
                    {modes.map(mode => (
                        <TouchableOpacity
                            key={mode.id}
                            onPress={() => { triggerHaptic('selection'); setAppMode(mode.id); }}
                            className={`flex-row items-center justify-between p-4 rounded-2xl mb-2 ${appMode === mode.id ? 'bg-primary/10 border-2 border-primary' : 'bg-gray-50 dark:bg-slate-800'
                                }`}
                        >
                            <View className="flex-row items-center">
                                <Text className="text-2xl mr-3">{mode.icon}</Text>
                                <Text className={`font-semibold ${appMode === mode.id ? 'text-primary' : 'text-text dark:text-white'}`}>
                                    {mode.label}
                                </Text>
                            </View>
                            {appMode === mode.id && (
                                <View className="w-6 h-6 rounded-full bg-primary items-center justify-center">
                                    <Text className="text-white text-xs">✓</Text>
                                </View>
                            )}
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Notifications */}
                <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                    <View className="flex-row items-center mb-4">
                        <Bell size={20} color="#FF8E9E" />
                        <Text className="text-lg font-bold text-text dark:text-white ml-2">Notifications</Text>
                    </View>

                    <View className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-slate-800">
                        <Text className="text-text dark:text-white">Enable Notifications</Text>
                        <Switch
                            value={localSettings.notificationsEnabled}
                            onValueChange={(val) => handleToggle('notificationsEnabled', val)}
                            trackColor={{ false: '#D1D5DB', true: '#FF8E9E' }}
                            thumbColor="#fff"
                        />
                    </View>

                    <View className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-slate-800">
                        <Text className="text-text dark:text-white">Period Reminders</Text>
                        <Switch
                            value={localSettings.reminders?.periodReminder}
                            onValueChange={(val) => handleToggle('reminders', { ...localSettings.reminders, periodReminder: val })}
                            trackColor={{ false: '#D1D5DB', true: '#FF8E9E' }}
                            thumbColor="#fff"
                            disabled={!localSettings.notificationsEnabled}
                        />
                    </View>

                    <View className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-slate-800">
                        <Text className="text-text dark:text-white">Ovulation Reminders</Text>
                        <Switch
                            value={localSettings.reminders?.ovulationReminder}
                            onValueChange={(val) => handleToggle('reminders', { ...localSettings.reminders, ovulationReminder: val })}
                            trackColor={{ false: '#D1D5DB', true: '#FF8E9E' }}
                            thumbColor="#fff"
                            disabled={!localSettings.notificationsEnabled}
                        />
                    </View>

                    <View className="flex-row items-center justify-between py-3">
                        <Text className="text-text dark:text-white">BBT Reminders (TTC)</Text>
                        <Switch
                            value={localSettings.reminders?.bbtReminder}
                            onValueChange={(val) => handleToggle('reminders', { ...localSettings.reminders, bbtReminder: val })}
                            trackColor={{ false: '#D1D5DB', true: '#FF8E9E' }}
                            thumbColor="#fff"
                            disabled={!localSettings.notificationsEnabled}
                        />
                    </View>
                </View>

                {/* Privacy & Security */}
                <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                    <View className="flex-row items-center mb-4">
                        <Lock size={20} color="#FF8E9E" />
                        <Text className="text-lg font-bold text-text dark:text-white ml-2">Privacy & Security</Text>
                    </View>

                    <View className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-slate-800">
                        <Text className="text-text dark:text-white">Require Authentication</Text>
                        <Switch
                            value={localSettings.requireAuth}
                            onValueChange={(val) => handleToggle('requireAuth', val)}
                            trackColor={{ false: '#D1D5DB', true: '#FF8E9E' }}
                            thumbColor="#fff"
                        />
                    </View>

                    <TouchableOpacity className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-slate-800">
                        <Text className="text-text dark:text-white">Disguise Mode</Text>
                        <ChevronRight size={20} color="#9CA3AF" />
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-row items-center justify-between py-3">
                        <Text className="text-text dark:text-white">Auto-Lock Timer</Text>
                        <View className="flex-row items-center">
                            <Text className="text-gray-500 dark:text-gray-400 mr-2">{localSettings.autoLockMinutes} min</Text>
                            <ChevronRight size={20} color="#9CA3AF" />
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Appearance */}
                <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                    <View className="flex-row items-center mb-4">
                        <Moon size={20} color="#FF8E9E" />
                        <Text className="text-lg font-bold text-text dark:text-white ml-2">Appearance</Text>
                    </View>

                    <TouchableOpacity className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-slate-800">
                        <Text className="text-text dark:text-white">Theme</Text>
                        <View className="flex-row items-center">
                            <Text className="text-gray-500 dark:text-gray-400 mr-2 capitalize">{localSettings.theme}</Text>
                            <ChevronRight size={20} color="#9CA3AF" />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-row items-center justify-between py-3">
                        <Text className="text-text dark:text-white">Language</Text>
                        <View className="flex-row items-center">
                            <Text className="text-gray-500 dark:text-gray-400 mr-2">English</Text>
                            <ChevronRight size={20} color="#9CA3AF" />
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Health & Learning */}
                <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                    <View className="flex-row items-center mb-4">
                        <Heart size={20} color="#FF8E9E" />
                        <Text className="text-lg font-bold text-text dark:text-white ml-2">Health & Learning</Text>
                    </View>

                    <TouchableOpacity className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-slate-800">
                        <Text className="text-text dark:text-white">Health Conditions</Text>
                        <ChevronRight size={20} color="#9CA3AF" />
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-row items-center justify-between py-3">
                        <Text className="text-text dark:text-white">Educational Content</Text>
                        <ChevronRight size={20} color="#9CA3AF" />
                    </TouchableOpacity>
                </View>

                {/* Data Management */}
                <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                    <View className="flex-row items-center mb-4">
                        <Database size={20} color="#FF8E9E" />
                        <Text className="text-lg font-bold text-text dark:text-white ml-2">Data Management</Text>
                    </View>

                    <View className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-slate-800">
                        <Text className="text-text dark:text-white">Cloud Backup</Text>
                        <Switch
                            value={localSettings.backupEnabled}
                            onValueChange={(val) => handleToggle('backupEnabled', val)}
                            trackColor={{ false: '#D1D5DB', true: '#FF8E9E' }}
                            thumbColor="#fff"
                        />
                    </View>

                    <TouchableOpacity
                        onPress={handleExportData}
                        className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-slate-800"
                    >
                        <Text className="text-text dark:text-white">Export Data</Text>
                        <ChevronRight size={20} color="#9CA3AF" />
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-slate-800">
                        <Text className="text-text dark:text-white">Import Data</Text>
                        <ChevronRight size={20} color="#9CA3AF" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={handleResetAll}
                        className="flex-row items-center justify-between py-3"
                    >
                        <Text className="text-red-500">Delete All Data</Text>
                        <ChevronRight size={20} color="#EF4444" />
                    </TouchableOpacity>
                </View>

                {/* Health Profile */}
                <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-6 border border-gray-200 dark:border-slate-800">
                    <View className="flex-row items-center mb-4">
                        <Heart size={20} color="#FF8E9E" />
                        <Text className="text-lg font-bold text-text dark:text-white ml-2">Health Profile</Text>
                    </View>

                    <TouchableOpacity className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-slate-800">
                        <Text className="text-text dark:text-white">Health Conditions</Text>
                        <View className="flex-row items-center">
                            <Text className="text-gray-500 dark:text-gray-400 mr-2">
                                {healthConditions?.length || 0} selected
                            </Text>
                            <ChevronRight size={20} color="#9CA3AF" />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-row items-center justify-between py-3">
                        <Text className="text-text dark:text-white">Birth Control Method</Text>
                        <View className="flex-row items-center">
                            <Text className="text-gray-500 dark:text-gray-400 mr-2 capitalize">
                                {birthControlMethod || 'None'}
                            </Text>
                            <ChevronRight size={20} color="#9CA3AF" />
                        </View>
                    </TouchableOpacity>
                </View>

                {/* About */}
                <View className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-20 border border-gray-200 dark:border-slate-800">
                    <View className="flex-row items-center mb-4">
                        <Info size={20} color="#FF8E9E" />
                        <Text className="text-lg font-bold text-text dark:text-white ml-2">About</Text>
                    </View>

                    <TouchableOpacity className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-slate-800">
                        <Text className="text-text dark:text-white">App Version</Text>
                        <Text className="text-gray-500 dark:text-gray-400">1.0.0</Text>
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-slate-800">
                        <Text className="text-text dark:text-white">Privacy Policy</Text>
                        <ChevronRight size={20} color="#9CA3AF" />
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-slate-800">
                        <Text className="text-text dark:text-white">Terms of Service</Text>
                        <ChevronRight size={20} color="#9CA3AF" />
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-row items-center justify-between py-3">
                        <Text className="text-text dark:text-white">Rate App</Text>
                        <ChevronRight size={20} color="#9CA3AF" />
                    </TouchableOpacity>
                </View>

                <View className="h-20" />
            </ScrollView>
        </SafeAreaView>
    );
}
