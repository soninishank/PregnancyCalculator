import React, { useRef, useState } from 'react';
import { View, Text, FlatList, Dimensions, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ChevronRight, Activity, Thermometer, Smile, Frown, Wind, Zap, Heart } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient'; // If available, else View

const { width, height } = Dimensions.get('window');

const SLIDES = [
    {
        id: '1',
        bg: 'bg-[#004D56]', // Teal
        title: 'Connecting the dots.\nYour cycle, decoded.',
        type: 'cycle'
    },
    {
        id: '2',
        bg: 'bg-[#5D2E0C]', // Brown
        title: 'Beyond bleeding.\nThe more you track,\nthe more you know.',
        type: 'grid'
    },
    {
        id: '3',
        bg: 'bg-[#0B4F3C]', // Dark Green
        title: 'It’s not in your head.\nIt’s in your data.',
        type: 'stats'
    }
];

// Mock components for slides
const CycleGraphic = () => (
    <View className="items-center justify-center mt-10">
        <View className="w-64 h-64 rounded-full border-[20px] border-white/10 items-center justify-center relative">
            <View className="absolute top-0 right-0 w-full h-full border-[20px] border-red-600 rounded-full" style={{ borderRightColor: 'transparent', borderBottomColor: 'transparent', borderLeftColor: 'transparent', elevation: 5, transform: [{ rotate: '45deg' }] }} />
            <Text className="text-white font-bold">Today, Jan 18</Text>
            <Text className="text-white text-3xl font-bold mt-2 text-center">6 days until your{'\n'}next period</Text>
            <Text className="text-white/60 mt-4 text-xs">About the luteal phase v</Text>
            <View className="absolute bottom-[-10] bg-cyan-500 w-8 h-8 rounded-full border-4 border-[#004D56]" />
        </View>
    </View>
);

const IconGrid = () => (
    <View className="flex-row flex-wrap justify-center mt-10 gap-4">
        {[
            { label: 'PAP smear', color: 'bg-pink-400', icon: Thermometer },
            { label: 'Salty', color: 'bg-orange-500', icon: Zap },
            { label: 'Breast tenderness', color: 'bg-blue-500', icon: Wind },
            { label: 'Excited', color: 'bg-orange-400', icon: Smile },
            { label: 'Taken', color: 'bg-rose-400', icon: Heart },
            { label: 'High sex drive', color: 'bg-teal-600', icon: Activity },
            { label: 'Running', color: 'bg-teal-700', icon: Activity },
            { label: 'Bloated', color: 'bg-blue-600', icon: Frown },
        ].map((item, i) => (
            <View key={i} className="items-center w-[22%] mb-4">
                <View className={`${item.color} w-16 h-16 rounded-2xl items-center justify-center mb-2 shadow-lg`}>
                    <item.icon color="white" size={24} />
                </View>
                <Text className="text-white/80 text-xs text-center font-medium">{item.label}</Text>
            </View>
        ))}
    </View>
);

const StatsPreview = () => (
    <View className="mt-8 px-4 w-full">
        <View className="flex-row gap-4 mb-4">
            <View className="bg-white/10 p-4 rounded-2xl flex-1">
                <Text className="text-white font-bold mb-1">Cycle length</Text>
                <Text className="text-white text-2xl font-bold">30 days</Text>
            </View>
            <View className="bg-white/10 p-4 rounded-2xl flex-1">
                <Text className="text-white font-bold mb-1">Cramp history</Text>
                <View className="flex-row gap-1 mt-2 items-end h-8">
                    {[20, 40, 60, 30, 80].map((h, i) => (
                        <View key={i} className="bg-blue-400 w-2 rounded-full" style={{ height: h + '%' }} />
                    ))}
                </View>
            </View>
        </View>
        <View className="bg-white/10 p-4 rounded-2xl w-full">
            <Text className="text-white font-bold mb-4">Your typical cycle</Text>
            <View className="flex-row items-end justify-between h-20 px-2">
                <View className="bg-red-800/80 w-[40%] h-full rounded-t-full" />
                <View className="bg-emerald-800/80 w-[55%] h-[80%] rounded-t-full" />
            </View>
        </View>
    </View>
);

export default function WelcomeScreen() {
    const navigation = useNavigation();
    const [currentIndex, setCurrentIndex] = useState(0);

    const onScroll = (e) => {
        const x = e.nativeEvent.contentOffset.x;
        setCurrentIndex(Math.round(x / width));
    };

    const renderItem = ({ item }) => (
        <View style={{ width, height }} className={`${item.bg} items-center pt-20 px-6`}>
            {/* Pagination Line */}
            <View className="flex-row gap-2 mb-8">
                {SLIDES.map((_, i) => (
                    <View
                        key={i}
                        className={`h-1 rounded-full ${i === currentIndex ? 'w-8 bg-white' : 'w-8 bg-white/20'}`}
                    />
                ))}
            </View>

            <Text className="text-white text-3xl font-bold text-center leading-9">
                {item.title}
            </Text>

            {item.type === 'cycle' && <CycleGraphic />}
            {item.type === 'grid' && <IconGrid />}
            {item.type === 'stats' && <StatsPreview />}
        </View>
    );

    return (
        <View className="flex-1">
            <FlatList
                data={SLIDES}
                renderItem={renderItem}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={onScroll}
                scrollEventThrottle={16}
                className="flex-1"
                bounces={false}
            />

            <View className="absolute bottom-12 w-full px-6 items-center">
                <TouchableOpacity onPress={() => navigation.navigate('Onboarding')}>
                    <Text className="text-white/60 font-bold mb-6">I have an account</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    className="bg-cyan-300 w-full py-4 rounded-full items-center shadow-lg"
                    onPress={() => navigation.navigate('Onboarding')}
                >
                    <Text className="text-[#004D56] font-bold text-lg">Create account</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
