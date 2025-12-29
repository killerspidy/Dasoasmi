import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { Text } from '@/components/ui/text';
import { useFonts, Cormorant_300Light } from '@expo-google-fonts/cormorant';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen() {
    const [fontsLoaded] = useFonts({ Cormorant_300Light });
    const [notifications, setNotifications] = useState(true);
    const [dailyReminder, setDailyReminder] = useState(true);
    const [soundEffects, setSoundEffects] = useState(false);

    if (!fontsLoaded) {
        return null;
    }

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.title}>Settings</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Notifications Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Notifications</Text>

                    <View style={styles.settingItem}>
                        <View style={styles.settingInfo}>
                            <Text style={styles.settingLabel}>Push Notifications</Text>
                            <Text style={styles.settingDescription}>
                                Receive updates and reminders
                            </Text>
                        </View>
                        <Switch
                            value={notifications}
                            onValueChange={setNotifications}
                            trackColor={{ false: '#2A2A2A', true: '#8B9A7A' }}
                            thumbColor={notifications ? '#C9B896' : '#666666'}
                        />
                    </View>

                    <View style={styles.settingItem}>
                        <View style={styles.settingInfo}>
                            <Text style={styles.settingLabel}>Daily Reminder</Text>
                            <Text style={styles.settingDescription}>
                                Get reminded to read daily shloka
                            </Text>
                        </View>
                        <Switch
                            value={dailyReminder}
                            onValueChange={setDailyReminder}
                            trackColor={{ false: '#2A2A2A', true: '#8B9A7A' }}
                            thumbColor={dailyReminder ? '#C9B896' : '#666666'}
                        />
                    </View>
                </View>

                {/* Preferences Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Preferences</Text>

                    <View style={styles.settingItem}>
                        <View style={styles.settingInfo}>
                            <Text style={styles.settingLabel}>Sound Effects</Text>
                            <Text style={styles.settingDescription}>
                                Play sounds for interactions
                            </Text>
                        </View>
                        <Switch
                            value={soundEffects}
                            onValueChange={setSoundEffects}
                            trackColor={{ false: '#2A2A2A', true: '#8B9A7A' }}
                            thumbColor={soundEffects ? '#C9B896' : '#666666'}
                        />
                    </View>

                    <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
                        <View style={styles.settingInfo}>
                            <Text style={styles.settingLabel}>Language</Text>
                            <Text style={styles.settingDescription}>English</Text>
                        </View>
                        <Text style={styles.arrow}>›</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
                        <View style={styles.settingInfo}>
                            <Text style={styles.settingLabel}>Font Size</Text>
                            <Text style={styles.settingDescription}>Medium</Text>
                        </View>
                        <Text style={styles.arrow}>›</Text>
                    </TouchableOpacity>
                </View>

                {/* Account Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Account</Text>

                    <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
                        <View style={styles.settingInfo}>
                            <Text style={styles.settingLabel}>Edit Profile</Text>
                            <Text style={styles.settingDescription}>
                                Update your information
                            </Text>
                        </View>
                        <Text style={styles.arrow}>›</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
                        <View style={styles.settingInfo}>
                            <Text style={styles.settingLabel}>Privacy</Text>
                            <Text style={styles.settingDescription}>
                                Manage your privacy settings
                            </Text>
                        </View>
                        <Text style={styles.arrow}>›</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
                        <View style={styles.settingInfo}>
                            <Text style={styles.settingLabel}>Change Password</Text>
                            <Text style={styles.settingDescription}>
                                Update your password
                            </Text>
                        </View>
                        <Text style={styles.arrow}>›</Text>
                    </TouchableOpacity>
                </View>

                {/* About Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>About</Text>

                    <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
                        <View style={styles.settingInfo}>
                            <Text style={styles.settingLabel}>Terms of Service</Text>
                        </View>
                        <Text style={styles.arrow}>›</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
                        <View style={styles.settingInfo}>
                            <Text style={styles.settingLabel}>Privacy Policy</Text>
                        </View>
                        <Text style={styles.arrow}>›</Text>
                    </TouchableOpacity>

                    <View style={styles.settingItem}>
                        <View style={styles.settingInfo}>
                            <Text style={styles.settingLabel}>App Version</Text>
                            <Text style={styles.settingDescription}>1.0.0</Text>
                        </View>
                    </View>
                </View>

                {/* Danger Zone */}
                <View style={styles.section}>
                    <TouchableOpacity style={styles.dangerButton} activeOpacity={0.7}>
                        <Text style={styles.dangerButtonText}>Delete Account</Text>
                    </TouchableOpacity>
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
    header: {
        padding: 24,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#1A1A1A',
    },
    title: {
        fontFamily: 'Cormorant_300Light',
        fontSize: 32,
        color: '#FFFFFF',
    },
    scrollContent: {
        padding: 24,
        gap: 32,
    },
    section: {
        gap: 1,
        backgroundColor: '#2A2A2A',
        borderRadius: 12,
        overflow: 'hidden',
    },
    sectionTitle: {
        fontSize: 12,
        color: '#666666',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 8,
        backgroundColor: '#000000',
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#1A1A1A',
        paddingVertical: 16,
        paddingHorizontal: 16,
    },
    settingInfo: {
        flex: 1,
        gap: 4,
    },
    settingLabel: {
        fontSize: 16,
        color: '#FFFFFF',
        fontWeight: '500',
    },
    settingDescription: {
        fontSize: 13,
        color: '#666666',
    },
    arrow: {
        fontSize: 20,
        color: '#666666',
        marginLeft: 8,
    },
    dangerButton: {
        backgroundColor: '#1A1A1A',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#D97777',
    },
    dangerButtonText: {
        fontSize: 16,
        color: '#D97777',
        fontWeight: '600',
    },
});
