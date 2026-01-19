import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { LayoutDashboard, Calendar as CalendarIcon, PieChart, Settings, Flower, Flower2, Baby, Sparkles } from 'lucide-react-native';

import { useCycleStore } from './src/store/useCycleStore';
import OnboardingScreen from './src/screens/OnboardingScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import CalendarScreen from './src/screens/CalendarScreen';
import InsightsScreen from './src/screens/InsightsScreen';
import FertilityScreen from './src/screens/FertilityScreen';
import PregnancyScreen from './src/screens/PregnancyScreen';
import CycleSyncingScreen from './src/screens/CycleSyncingScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import { authenticate } from './src/utils/privacy';
import './src/utils/i18n';



const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#FF8E9E',
        tabBarInactiveTintColor: '#A0A0A0',
        tabBarStyle: {
          borderTopWidth: 0,
          elevation: 0,
          backgroundColor: '#FFF9FA',
        }
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ color, size }) => <LayoutDashboard color={color} size={size} />
        }}
      />
      <Tab.Screen
        name="Calendar"
        component={CalendarScreen}
        options={{
          tabBarIcon: ({ color, size }) => <CalendarIcon color={color} size={size} />
        }}
      />
      <Tab.Screen
        name="Fertility"
        component={FertilityScreen}
        options={{
          tabBarLabel: 'Fertility',
          tabBarIcon: ({ color, size }) => <Flower2 color={color} size={size} />
        }}
      />
      <Tab.Screen
        name="Pregnancy"
        component={PregnancyScreen}
        options={{
          tabBarLabel: 'Pregnancy',
          tabBarIcon: ({ color, size }) => <Baby color={color} size={size} />
        }}
      />
      <Tab.Screen
        name="Insights"
        component={InsightsScreen}
        options={{
          tabBarIcon: ({ color, size }) => <PieChart color={color} size={size} />
        }}
      />
      <Tab.Screen
        name="Wellness"
        component={CycleSyncingScreen}
        options={{
          tabBarLabel: 'Wellness',
          tabBarIcon: ({ color, size }) => <Sparkles color={color} size={size} />
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Settings color={color} size={size} />
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  const onboarded = useCycleStore((state) => state.onboarded);
  const [isLocked, setIsLocked] = React.useState(true);

  React.useEffect(() => {
    if (onboarded) {
      authenticate().then(success => {
        if (success) setIsLocked(false);
      });
    } else {
      setIsLocked(false);
    }
  }, [onboarded]);

  if (isLocked) {
    return (
      <View className="flex-1 bg-background justify-center items-center">
        <Flower size={64} color="#FF8E9E" />
        <Text className="mt-4 text-primary font-bold">LOCKED</Text>
        <TouchableOpacity
          className="mt-8 bg-primary px-8 py-3 rounded-full"
          onPress={() => authenticate().then(s => s && setIsLocked(false))}
        >
          <Text className="text-white font-bold">Unlock</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator screenOptions={{ headerShown: false }}>


        {!onboarded ? (
          <>
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          </>
        ) : (
          <Stack.Screen name="Main" component={MainTabs} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
