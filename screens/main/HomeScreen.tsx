import React from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from '@/components/ui/text';
import { useFonts, Cormorant_300Light } from '@expo-google-fonts/cormorant';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
    const [fontsLoaded] = useFonts({ Cormorant_300Light });

    if (!fontsLoaded) {
        return null;
    }

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.greeting}>Namaste 🙏</Text>
                    <Text style={styles.title}>Your Daily Wisdom</Text>
                </View>

                {/* Daily Quote Card */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Shloka of the Day</Text>
                    <Text style={styles.sanskrit}>
                        कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।
                    </Text>
                    <Text style={styles.translation}>
                        You have the right to perform your duties, but not to the fruits of your actions.
                    </Text>
                    <Text style={styles.source}>— Bhagavad Gita 2.47</Text>
                </View>

                {/* Quick Actions */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Quick Actions</Text>
                    <View style={styles.actions}>
                        <TouchableOpacity style={styles.actionButton}>
                            <Text style={styles.actionIcon}>📿</Text>
                            <Text style={styles.actionLabel}>Browse Shlokas</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionButton}>
                            <Text style={styles.actionIcon}>⭐</Text>
                            <Text style={styles.actionLabel}>Favorites</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Recent Activity */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Recent Activity</Text>
                    <View style={styles.activityList}>
                        <View style={styles.activityItem}>
                            <Text style={styles.activityIcon}>📖</Text>
                            <View style={styles.activityContent}>
                                <Text style={styles.activityTitle}>Read: Bhagavad Gita</Text>
                                <Text style={styles.activityTime}>2 hours ago</Text>
                            </View>
                        </View>
                        <View style={styles.activityItem}>
                            <Text style={styles.activityIcon}>💾</Text>
                            <View style={styles.activityContent}>
                                <Text style={styles.activityTitle}>Saved: Morning Prayer</Text>
                                <Text style={styles.activityTime}>Yesterday</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
    },
    scrollContent: {
        padding: 24,
        gap: 24,
    },
    header: {
        gap: 8,
    },
    greeting: {
        fontSize: 16,
        color: '#A0A0A0',
    },
    title: {
        fontFamily: 'Cormorant_300Light',
        fontSize: 32,
        color: '#FFFFFF',
    },
    card: {
        backgroundColor: '#1A1A1A',
        borderRadius: 16,
        padding: 24,
        gap: 16,
        borderWidth: 1,
        borderColor: '#2A2A2A',
    },
    cardTitle: {
        fontSize: 14,
        color: '#8B9A7A',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    sanskrit: {
        fontFamily: 'Cormorant_300Light',
        fontSize: 20,
        color: '#C9B896',
        lineHeight: 32,
    },
    translation: {
        fontSize: 15,
        color: '#FFFFFF',
        lineHeight: 24,
    },
    source: {
        fontSize: 13,
        color: '#666666',
        fontStyle: 'italic',
    },
    section: {
        gap: 16,
    },
    sectionTitle: {
        fontSize: 18,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    actions: {
        flexDirection: 'row',
        gap: 12,
    },
    actionButton: {
        flex: 1,
        backgroundColor: '#1A1A1A',
        borderRadius: 12,
        padding: 20,
        alignItems: 'center',
        gap: 8,
        borderWidth: 1,
        borderColor: '#2A2A2A',
    },
    actionIcon: {
        fontSize: 32,
    },
    actionLabel: {
        fontSize: 14,
        color: '#FFFFFF',
        fontWeight: '500',
    },
    activityList: {
        gap: 12,
    },
    activityItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1A1A1A',
        borderRadius: 12,
        padding: 16,
        gap: 16,
        borderWidth: 1,
        borderColor: '#2A2A2A',
    },
    activityIcon: {
        fontSize: 24,
    },
    activityContent: {
        flex: 1,
        gap: 4,
    },
    activityTitle: {
        fontSize: 15,
        color: '#FFFFFF',
        fontWeight: '500',
    },
    activityTime: {
        fontSize: 13,
        color: '#666666',
    },
});
