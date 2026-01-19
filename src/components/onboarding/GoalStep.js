import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Activity, Heart, Baby, CheckCircle2 } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const GOALS = [
    {
        id: 'PERIOD',
        label: 'Track my period',
        desc: 'Log cycles, symptoms & predict next periods.',
        icon: Activity,
        gradient: ['#FF9A9E', '#FECFEF'],
        iconColor: '#FF6B95'
    },
    {
        id: 'TTC',
        label: 'Try to conceive',
        desc: 'Track fertility, ovulation & get pregnant faster.',
        icon: Heart,
        gradient: ['#A18CD1', '#FBC2EB'],
        iconColor: '#9B81CE'
    },
    {
        id: 'PREGNANCY',
        label: 'Track pregnancy',
        desc: 'Follow baby growth & maternal health.',
        icon: Baby,
        gradient: ['#FFECD2', '#FCB69F'],
        iconColor: '#FF9A8B' /* darker peach */
    },
];

export default function GoalStep({ selected, onSelect }) {
    return (
        <View className="gap-5 mt-4">
            {GOALS.map((item) => {
                const isSelected = selected === item.id;
                return (
                    <TouchableOpacity
                        key={item.id}
                        onPress={() => onSelect(item.id)}
                        activeOpacity={0.9}
                        className={`rounded-3xl overflow-hidden border-2 ${isSelected ? 'border-primary' : 'border-transparent'}`}
                        style={{
                            height: 120,
                            shadowColor: isSelected ? '#FA798F' : '#000',
                            shadowOffset: { width: 0, height: 4 },
                            shadowOpacity: isSelected ? 0.35 : 0.1,
                            shadowRadius: 10,
                            elevation: isSelected ? 10 : 2
                        }}
                    >
                        <LinearGradient
                            colors={item.gradient}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            className="flex-1 flex-row items-center px-6"
                        >
                            <View className="bg-white/80 w-14 h-14 rounded-2xl items-center justify-center mr-5 shadow-sm">
                                <item.icon color={item.iconColor} size={28} strokeWidth={2.5} />
                            </View>
                            <View className="flex-1 py-4">
                                <Text className="text-gray-800 text-lg font-bold mb-1">{item.label}</Text>
                                <Text className="text-gray-700 text-sm leading-4 pr-2">{item.desc}</Text>
                            </View>

                            {isSelected && (
                                <View className="bg-white rounded-full p-1 shadow-sm">
                                    <CheckCircle2 size={22} color={item.iconColor} fill="transparent" />
                                </View>
                            )}
                        </LinearGradient>
                    </TouchableOpacity>
                )
            })}
        </View>
    );
}
