import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Book, Video, FileText, Heart, Baby, Flower2, Brain, Shield, ChevronRight } from 'lucide-react-native';
import { triggerHaptic } from '../utils/haptics';

const EDUCATIONAL_CONTENT = {
    menstruation: {
        title: 'Understanding Your Period',
        icon: '🩸',
        color: '#FF8E9E',
        articles: [
            {
                title: 'What is a Normal Period?',
                duration: '5 min read',
                content: 'Learn about cycle length, flow, and what\'s considered healthy.',
                topics: ['Cycle basics', 'Flow patterns', 'Duration', 'Color meaning'],
            },
            {
                title: 'Period Pain Management',
                duration: '7 min read',
                content: 'Natural and medical approaches to managing menstrual cramps.',
                topics: ['Heat therapy', 'Exercise', 'Diet', 'When to see a doctor'],
            },
            {
                title: 'Irregular Periods: Causes & Solutions',
                duration: '8 min read',
                content: 'Why cycles vary and when to be concerned.',
                topics: ['Stress impact', 'Hormones', 'PCOS', 'Thyroid issues'],
            },
        ],
    },
    fertility: {
        title: 'Fertility & Conception',
        icon: '🌸',
        color: '#A855F7',
        articles: [
            {
                title: 'Understanding Your Fertile Window',
                duration: '6 min read',
                content: 'Learn when you\'re most likely to conceive.',
                topics: ['Ovulation timing', 'Cervical mucus', 'BBT', 'Conception probability'],
            },
            {
                title: 'Tracking BBT Effectively',
                duration: '10 min read',
                content: 'Master basal body temperature tracking for fertility.',
                topics: ['When to measure', 'Chart interpretation', 'Biphasic pattern', 'Common mistakes'],
            },
            {
                title: 'Cervical Mucus Guide',
                duration: '5 min read',
                content: 'Decode your body\'s natural fertility signals.',
                topics: ['Types of mucus', 'Fertile vs infertile', 'Peak fertility signs'],
            },
            {
                title: 'Optimizing Conception Chances',
                duration: '12 min read',
                content: 'Evidence-based tips to boost fertility.',
                topics: ['Timing intercourse', 'Lifestyle factors', 'Nutrition', 'Stress management'],
            },
        ],
    },
    pregnancy: {
        title: 'Pregnancy Journey',
        icon: '🤰',
        color: '#10B981',
        articles: [
            {
                title: 'First Trimester Guide',
                duration: '15 min read',
                content: 'What to expect in weeks 1-13.',
                topics: ['Early symptoms', 'Prenatal care', 'Nutrition', 'Common concerns'],
            },
            {
                title: 'Second Trimester: The Glow',
                duration: '12 min read',
                content: 'Weeks 14-27 - often the easiest phase.',
                topics: ['Baby movement', 'Anatomy scan', 'Energy return', 'Body changes'],
            },
            {
                title: 'Third Trimester Preparation',
                duration: '15 min read',
                content: 'Getting ready for birth (weeks 28-40).',
                topics: ['Labor signs', 'Hospital bag', 'Birth plan', 'Final preparations'],
            },
            {
                title: 'Kick Counting & Baby Movement',
                duration: '6 min read',
                content: 'Monitoring baby\'s health through movement.',
                topics: ['When to start', 'How to count', 'Normal patterns', 'When to call doctor'],
            },
        ],
    },
    hormones: {
        title: 'Hormones & Your Cycle',
        icon: '🔬',
        color: '#6366F1',
        articles: [
            {
                title: 'The Four Cycle Phases Explained',
                duration: '10 min read',
                content: 'Deep dive into menstrual, follicular, ovulatory, and luteal phases.',
                topics: ['Hormone changes', 'Physical effects', 'Mood impacts', 'Energy levels'],
            },
            {
                title: 'Estrogen & Progesterone Balance',
                duration: '8 min read',
                content: 'How these key hormones work together.',
                topics: ['Estrogen roles', 'Progesterone functions', 'Imbalance symptoms', 'Testing'],
            },
            {
                title: 'PMS vs PMDD',
                duration: '7 min read',
                content: 'Understanding premenstrual symptoms.',
                topics: ['PMS symptoms', 'PMDD diagnosis', 'Treatment options', 'Coping strategies'],
            },
        ],
    },
    wellness: {
        title: 'Health & Wellness',
        icon: '✨',
        color: '#F59E0B',
        articles: [
            {
                title: 'Nutrition for Hormone Health',
                duration: '12 min read',
                content: 'Foods that support hormonal balance.',
                topics: ['Phytoestrogens', 'Healthy fats', 'Blood sugar', 'Gut health'],
            },
            {
                title: 'Exercise & Your Cycle',
                duration: '10 min read',
                content: 'Sync workouts with your phases.',
                topics: ['Best exercises per phase', 'Energy optimization', 'Recovery', 'Overtraining'],
            },
            {
                title: 'Sleep & Circadian Rhythms',
                duration: '8 min read',
                content: 'How sleep affects your cycle.',
                topics: ['Sleep quality', 'Insomnia', 'Sleep tracking', 'Improvement tips'],
            },
            {
                title: 'Stress & Reproductive Health',
                duration: '9 min read',
                content: 'The cortisol-hormone connection.',
                topics: ['Stress impact', 'Cortisol effects', 'Management techniques', 'Mindfulness'],
            },
        ],
    },
    conditions: {
        title: 'Health Conditions',
        icon: '💊',
        color: '#EF4444',
        articles: [
            {
                title: 'PCOS: Complete Guide',
                duration: '20 min read',
                content: 'Everything about Polycystic Ovary Syndrome.',
                topics: ['Symptoms', 'Diagnosis', 'Treatment', 'Lifestyle management', 'Fertility'],
            },
            {
                title: 'Living with Endometriosis',
                duration: '18 min read',
                content: 'Managing endo symptoms and pain.',
                topics: ['Pain management', 'Treatment options', 'Surgery', 'Diet', 'Support'],
            },
            {
                title: 'Menopause Transition',
                duration: '15 min read',
                content: 'Perimenopause and menopause explained.',
                topics: ['Symptoms', 'Hormone therapy', 'Natural remedies', 'Long-term health'],
            },
            {
                title: 'Thyroid & Reproductive Health',
                duration: '10 min read',
                content: 'How thyroid affects periods and fertility.',
                topics: ['Hypothyroidism', 'Hyperthyroidism', 'Testing', 'Treatment'],
            },
        ],
    },
};

export default function EducationScreen() {
    const [selectedCategory, setSelectedCategory] = useState('menstruation');

    const categories = Object.keys(EDUCATIONAL_CONTENT);
    const currentContent = EDUCATIONAL_CONTENT[selectedCategory];

    const handleCategorySelect = (category) => {
        triggerHaptic('selection');
        setSelectedCategory(category);
    };

    const handleArticlePress = (article) => {
        triggerHaptic('impactMedium');
        // In production, this would open article detail screen or web view
        // Article navigation would be implemented here
    };

    const iconComponents = {
        menstruation: Book,
        fertility: Flower2,
        pregnancy: Baby,
        hormones: Brain,
        wellness: Heart,
        conditions: Shield,
    };

    return (
        <SafeAreaView className="flex-1 bg-background dark:bg-slate-950">
            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                <View className="p-6 pt-12">
                    <Text className="text-3xl font-bold text-text dark:text-white mb-2">Learn</Text>
                    <Text className="text-gray-600 dark:text-gray-400 mb-6">
                        Evidence-based health education
                    </Text>

                    {/* Category Tabs */}
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
                        {categories.map(cat => {
                            const IconComponent = iconComponents[cat];
                            const isSelected = selectedCategory === cat;
                            return (
                                <TouchableOpacity
                                    key={cat}
                                    onPress={() => handleCategorySelect(cat)}
                                    className={`mr-3 px-5 py-3 rounded-2xl ${isSelected
                                        ? 'bg-primary'
                                        : 'bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800'
                                        }`}
                                >
                                    <View className="items-center flex-row">
                                        <IconComponent size={18} color={isSelected ? 'white' : '#9CA3AF'} />
                                        <Text className={`ml-2 font-bold text-sm ${isSelected ? 'text-white' : 'text-gray-600 dark:text-gray-400'
                                            }`}>
                                            {EDUCATIONAL_CONTENT[cat].title.split(' ')[0]}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            );
                        })}
                    </ScrollView>

                    {/* Header */}
                    <View className="bg-gradient-to-r from-primary to-purple-500 rounded-3xl p-6 mb-6 shadow-lg">
                        <View className="flex-row items-center mb-2">
                            <Text className="text-5xl mr-3">{currentContent.icon}</Text>
                            <Text className="text-white text-2xl font-black flex-1">
                                {currentContent.title}
                            </Text>
                        </View>
                        <Text className="text-white/90 text-sm">
                            {currentContent.articles.length} articles
                        </Text>
                    </View>

                    {/* Articles */}
                    {currentContent.articles.map((article, index) => (
                        <TouchableOpacity
                            key={index}
                            onPress={() => handleArticlePress(article)}
                            className="bg-white dark:bg-slate-900 rounded-3xl p-6 mb-4 border border-gray-200 dark:border-slate-800"
                        >
                            <View className="flex-row items-start justify-between mb-3">
                                <View className="flex-1 pr-4">
                                    <Text className="text-text dark:text-white text-lg font-bold mb-2">
                                        {article.title}
                                    </Text>
                                    <Text className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                                        {article.content}
                                    </Text>
                                </View>
                                <ChevronRight size={20} color="#9CA3AF" />
                            </View>

                            {/* Topics */}
                            <View className="flex-row flex-wrap mb-3">
                                {article.topics.slice(0, 3).map((topic, idx) => (
                                    <View key={idx} className="bg-primary/10 px-3 py-1 rounded-full mr-2 mb-2">
                                        <Text className="text-primary text-xs font-semibold">{topic}</Text>
                                    </View>
                                ))}
                                {article.topics.length > 3 && (
                                    <View className="bg-gray-100 dark:bg-slate-800 px-3 py-1 rounded-full mb-2">
                                        <Text className="text-gray-600 dark:text-gray-400 text-xs font-semibold">
                                            +{article.topics.length - 3} more
                                        </Text>
                                    </View>
                                )}
                            </View>

                            {/* Duration */}
                            <View className="flex-row items-center">
                                <Book size={14} color="#9CA3AF" />
                                <Text className="text-gray-500 dark:text-gray-400 text-xs ml-1.5">
                                    {article.duration}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    ))}

                    {/* Coming Soon */}
                    <View className="bg-blue-50 dark:bg-blue-900/20 rounded-3xl p-6 border border-blue-200 dark:border-blue-800 mb-6">
                        <View className="flex-row items-center mb-3">
                            <Video size={24} color="#3B82F6" />
                            <Text className="text-blue-800 dark:text-blue-200 text-lg font-bold ml-2">
                                Coming Soon
                            </Text>
                        </View>
                        <Text className="text-blue-700 dark:text-blue-300 mb-3">
                            We{"'"}re working on adding:
                        </Text>
                        <View className="space-y-2">
                            <Text className="text-blue-700 dark:text-blue-300 text-sm">
                                • Video tutorials and expert interviews
                            </Text>
                            <Text className="text-blue-700 dark:text-blue-300 text-sm">
                                • Interactive quizzes and assessments
                            </Text>
                            <Text className="text-blue-700 dark:text-blue-300 text-sm">
                                • Personalized learning paths
                            </Text>
                            <Text className="text-blue-700 dark:text-blue-300 text-sm">
                                • Community Q&A forum
                            </Text>
                        </View>
                    </View>

                    {/* Medical Disclaimer */}
                    <View className="bg-yellow-50 dark:bg-yellow-900/20 rounded-3xl p-6 border border-yellow-200 dark:border-yellow-800 mb-20">
                        <View className="flex-row items-start">
                            <FileText size={20} color="#F59E0B" className="mt-0.5" />
                            <View className="flex-1 ml-3">
                                <Text className="text-yellow-800 dark:text-yellow-200 font-bold mb-2">
                                    Educational Content
                                </Text>
                                <Text className="text-yellow-700 dark:text-yellow-300 text-sm">
                                    All content is reviewed for accuracy but is not a substitute for professional medical advice. Always consult healthcare providers for medical decisions.
                                </Text>
                            </View>
                        </View>
                    </View>

                    <View className="h-20" />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
