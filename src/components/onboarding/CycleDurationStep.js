import React, { useRef, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Vibration } from 'react-native';
import * as Haptics from 'expo-haptics';

const ITEM_HEIGHT = 70;

export default function CycleDurationStep({ value, onChange, min, max, unit = 'days' }) {
    const data = Array.from({ length: max - min + 1 }, (_, i) => min + i);
    const scrollViewRef = useRef(null);

    useEffect(() => {
        // Initial positioning
        if (scrollViewRef.current) {
            const index = data.indexOf(value);
            if (index !== -1) {
                setTimeout(() => {
                    scrollViewRef.current?.scrollTo({ y: index * ITEM_HEIGHT, animated: false });
                }, 100);
            }
        }
    }, []);

    const handleScrollEnd = (e) => {
        const offsetY = e.nativeEvent.contentOffset.y;
        const index = Math.round(offsetY / ITEM_HEIGHT);
        const safeIndex = Math.max(0, Math.min(index, data.length - 1));
        const newValue = data[safeIndex];

        if (newValue !== value) {
            onChange(newValue);
            Haptics.selectionAsync(); // Nice touch
        }
    };

    return (
        <View className="flex-1 items-center justify-center">
            {/* Center Highlight Bar */}
            <View className="absolute w-full h-[70px] bg-primary/10 border-y-2 border-primary/20 z-0" pointerEvents="none" />

            <View className="h-[350px] w-full">
                <ScrollView
                    ref={scrollViewRef}
                    showsVerticalScrollIndicator={false}
                    snapToInterval={ITEM_HEIGHT}
                    decelerationRate="fast"
                    contentContainerStyle={{ paddingVertical: 140 }} // (350 - 70) / 2
                    onMomentumScrollEnd={handleScrollEnd}
                    onScrollEndDrag={handleScrollEnd}
                >
                    {data.map((item) => {
                        const isSelected = value === item;
                        return (
                            <TouchableOpacity
                                key={item}
                                onPress={() => {
                                    onChange(item);
                                    const index = data.indexOf(item);
                                    scrollViewRef.current?.scrollTo({ y: index * ITEM_HEIGHT, animated: true });
                                    Haptics.selectionAsync();
                                }}
                                style={{ height: ITEM_HEIGHT }}
                                className="items-center justify-center flex-row"
                            >
                                <Text className={`text-4xl font-bold transition-all ${isSelected ? 'text-primary' : 'text-gray-300 dark:text-gray-700'}`}>
                                    {item}
                                </Text>
                                <Text className={`ml-2 text-xl font-medium mt-2 ${isSelected ? 'text-primary' : 'text-gray-300 dark:text-gray-700'}`}>
                                    {unit}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>
        </View>
    );
}
