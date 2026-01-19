import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle, Path, G } from 'react-native-svg';

export default function CycleRing({
    size = 280,
    strokeWidth = 14,
    currentDay = 1,
    cycleLength = 28,
    periodDuration = 5,
    status = 'Follicular Phase'
}) {
    const radius = (size - strokeWidth) / 2;
    const center = size / 2;
    const circumference = radius * 2 * Math.PI;

    // Background circle (the gray track)
    // Period arc (the red part)
    const periodAngle = (periodDuration / cycleLength) * 360;
    const periodDash = (periodDuration / cycleLength) * circumference;

    // Current pointer position
    const progress = (currentDay - 1) / cycleLength;
    const currentAngle = progress * 360 - 90; // Starting from top
    const pointerX = center + radius * Math.cos((currentAngle * Math.PI) / 180);
    const pointerY = center + radius * Math.sin((currentAngle * Math.PI) / 180);

    return (
        <View style={{ width: size, height: size }} className="items-center justify-center">
            <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                <G rotation="-90" origin={`${center}, ${center}`}>
                    {/* Background Track */}
                    <Circle
                        cx={center}
                        cy={center}
                        r={radius}
                        stroke="#262626"
                        strokeWidth={strokeWidth}
                        fill="transparent"
                    />

                    {/* Period Highlight */}
                    <Circle
                        cx={center}
                        cy={center}
                        r={radius}
                        stroke="#EF4444"
                        strokeWidth={strokeWidth}
                        strokeDasharray={`${periodDash} ${circumference}`}
                        fill="transparent"
                        strokeLinecap="round"
                    />

                    {/* Luteal Phase Marker (Example: Grayer red) */}
                    {/* (This could be more complex with multiple arcs) */}
                </G>

                {/* Current Position Marker (Pointer) */}
                <G>
                    <Circle
                        cx={pointerX}
                        cy={pointerY}
                        r={strokeWidth / 1.2}
                        fill="#06B6D4" // Cyan pointer
                        stroke="#121212"
                        strokeWidth={3}
                    />
                    <Circle
                        cx={pointerX}
                        cy={pointerY}
                        r={strokeWidth / 4}
                        fill="white"
                    />
                </G>
            </Svg>

            {/* Internal Content */}
            <View className="absolute items-center">
                <Text className="text-white/60 text-sm font-medium">Today, {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</Text>
                <Text className="text-white text-3xl font-bold mt-1 text-center">
                    {status === 'Period Day' ? 'Your period is due' : (currentDay > cycleLength - 1 ? 'Period starts' : `Day ${currentDay}`)}
                </Text>
                <Text className="text-cyan-400 font-bold mt-2 uppercase tracking-widest text-xs">
                    {status}
                </Text>
            </View>
        </View>
    );
}
