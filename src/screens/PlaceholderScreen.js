import { View, Text } from 'react-native';

export default function PlaceholderScreen({ name }) {
    return (
        <View className="flex-1 justify-center items-center bg-background">
            <Text className="text-2xl font-bold text-primary">{name} Screen</Text>
            <Text className="text-gray-500 mt-2">Coming Soon...</Text>
        </View>
    );
}
