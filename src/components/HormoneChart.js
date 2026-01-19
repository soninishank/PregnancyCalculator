import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Path, G, Rect, Line } from 'react-native-svg';

/**
 * A stylized hormone level chart matching the Clue dashboard aesthetic.
 * Shows peaks for E2, LH, PG, FSH.
 */
export default function HormoneChart({ width = 350, height = 150, currentDay = 14 }) {
    // We normalize 28 days to width
    const getX = (day) => (day / 28) * width;
    const getY = (level) => height - (level / 100) * height;

    // Mock paths for hormones
    // Estrogen (Two peaks)
    const e2Path = `M 0 ${getY(10)} 
                    Q ${getX(7)} ${getY(30)}, ${getX(12)} ${getY(80)} 
                    L ${getX(14)} ${getY(40)} 
                    Q ${getX(20)} ${getY(60)}, ${getX(24)} ${getY(40)} 
                    L ${width} ${getY(10)}`;

    // LH (One large peak before ovulation)
    const lhPath = `M 0 ${getY(5)} 
                    L ${getX(11)} ${getY(10)} 
                    Q ${getX(13.5)} ${getY(95)}, ${getX(16)} ${getY(10)} 
                    L ${width} ${getY(5)}`;

    // Progesterone (One peak in luteal)
    const pgPath = `M 0 ${getY(5)} 
                    L ${getX(15)} ${getY(10)} 
                    Q ${getX(21)} ${getY(70)}, ${getX(26)} ${getY(10)} 
                    L ${width} ${getY(5)}`;

    return (
        <View style={{ width, height: height + 40 }}>
            <Svg width={width} height={height}>
                {/* Background Phase Blocks */}
                <Rect x={0} y={0} width={getX(14)} height={height} fill="#1E3A3A" opacity={0.3} />
                <Rect x={getX(14)} y={0} width={width - getX(14)} height={height} fill="#064E3B" opacity={0.3} />

                {/* Hormone Lines */}
                <Path d={e2Path} stroke="#3B82F6" strokeWidth={2.5} fill="transparent" />
                <Path d={lhPath} stroke="#EF4444" strokeWidth={2.5} fill="transparent" />
                <Path d={pgPath} stroke="#10B981" strokeWidth={2.5} fill="transparent" />

                {/* Current Day Indicator */}
                <Line
                    x1={getX(currentDay)} y1={0}
                    x2={getX(currentDay)} y2={height}
                    stroke="white" strokeWidth={2} strokeDasharray="5,5"
                />
            </Svg>

            {/* Labels */}
            <View className="flex-row justify-between mt-4">
                <View className="items-center">
                    <View className="w-3 h-3 bg-blue-500 rounded-full mb-1" />
                    <Text className="text-white/40 text-[10px] uppercase font-bold">Estrogen</Text>
                </View>
                <View className="items-center">
                    <View className="w-3 h-3 bg-red-500 rounded-full mb-1" />
                    <Text className="text-white/40 text-[10px] uppercase font-bold">LH</Text>
                </View>
                <View className="items-center">
                    <View className="w-3 h-3 bg-emerald-500 rounded-full mb-1" />
                    <Text className="text-white/40 text-[10px] uppercase font-bold">Progesterone</Text>
                </View>
            </View>

            {/* Phase Text */}
            <View className="flex-row justify-between mt-2 px-4">
                <Text className="text-pink-400/60 text-[10px] font-bold uppercase tracking-widest">Follicular phase</Text>
                <Text className="text-emerald-400/60 text-[10px] font-bold uppercase tracking-widest">Luteal phase</Text>
            </View>
        </View>
    );
}
