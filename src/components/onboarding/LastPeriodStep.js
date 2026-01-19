import React from 'react';
import { View, useColorScheme } from 'react-native';
import { Calendar } from 'react-native-calendars';

export default function LastPeriodStep({ date, onChange }) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    const theme = {
        backgroundColor: 'transparent',
        calendarBackground: 'transparent',
        textSectionTitleColor: isDark ? '#9CA3AF' : '#9CA3AF',
        selectedDayBackgroundColor: '#FF8E9E', // Primary
        selectedDayTextColor: '#ffffff',
        todayTextColor: '#FF8E9E',
        dayTextColor: isDark ? '#E5E7EB' : '#374151',
        textDisabledColor: isDark ? '#374151' : '#D1D5DB',
        arrowColor: '#FF8E9E',
        monthTextColor: isDark ? '#FFFFFF' : '#1F2937',
        indicatorColor: '#FF8E9E',
        textDayFontFamily: 'System',
        textMonthFontFamily: 'System',
        textDayHeaderFontFamily: 'System',
        textDayFontWeight: '500',
        textMonthFontWeight: 'bold',
        textDayHeaderFontWeight: '600',
        textDayFontSize: 16,
        textMonthFontSize: 18,
    };

    return (
        <View className="bg-white dark:bg-white/5 rounded-3xl p-4 shadow-sm border border-gray-100 dark:border-white/10 mt-4">
            <Calendar
                current={date}
                maxDate={new Date().toISOString().split('T')[0]}
                onDayPress={day => onChange(day.dateString)}
                markedDates={{
                    [date]: {
                        selected: true,
                        disableTouchEvent: true,
                        customStyles: {
                            container: {
                                backgroundColor: '#FF8E9E',
                                borderRadius: 12,
                                elevation: 2
                            },
                        }
                    }
                }}
                theme={theme}
                enableSwipeMonths={true}
            />
        </View>
    );
}
