import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Image, Switch, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from '@/components/ui/text';
import { useFonts, Cormorant_300Light } from '@expo-google-fonts/cormorant';
import { useColorScheme } from 'react-native';
import { useAuth } from '@/contexts/AuthContext';

interface SidebarProps {
    onClose: () => void;
    onNavigate: (screen: string) => void;
}

export default function Sidebar({ onClose, onNavigate }: SidebarProps) {
    const [fontsLoaded] = useFonts({ Cormorant_300Light });
    const colorScheme = useColorScheme();
    const [isDarkMode, setIsDarkMode] = useState(colorScheme === 'dark');
    const { signOut, userProfile } = useAuth();
    const [logoutLoading, setLogoutLoading] = useState(false);

    const handleLogout = async () => {
        try {
            setLogoutLoading(true);
            console.log('Logging out from sidebar...');
            await signOut();
            console.log('Signed out successfully');
            onClose();

            // Force reload on web
            if (Platform.OS === 'web') {
                setTimeout(() => {
                    window.location.href = window.location.origin;
                }, 100);
            }
        } catch (error: any) {
            console.error('Logout error:', error);
            setLogoutLoading(false);
        }
    };

    if (!fontsLoaded) {
        return null;
    }

    const menuItems = [
        { icon: '👥', label: 'Invite friends', screen: 'Invite' },
        { icon: '⚙️', label: 'Settings', screen: 'Settings' },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* User Profile Header */}
                <View style={styles.profileHeader}>
                    {userProfile?.profilePhotoURL ? (
                        <Image source={{ uri: userProfile.profilePhotoURL }} style={styles.profileImage} />
                    ) : (
                        <View style={styles.profileImage}>
                            <Text style={styles.profileInitial}>
                                {userProfile?.fullName?.charAt(0).toUpperCase() || 'U'}
                            </Text>
                        </View>
                    )}
                    <Text style={styles.profileName}>{userProfile?.fullName || 'User'}</Text>
                    <Text style={styles.profileEmail}>{userProfile?.email || ''}</Text>
                </View>
                {/* Dark Mode Toggle */}
                <View style={styles.darkModeSection}>
                    <View style={styles.darkModeItem}>
                        <View style={styles.darkModeInfo}>
                            <Text style={styles.darkModeIcon}>🌙</Text>
                            <Text style={styles.darkModeLabel}>Dark Mode</Text>
                        </View>
                        <Switch
                            value={isDarkMode}
                            onValueChange={setIsDarkMode}
                            trackColor={{ false: '#2A2A2A', true: '#8B9A7A' }}
                            thumbColor={isDarkMode ? '#C9B896' : '#666666'}
                        />
                    </View>
                </View>

                {/* Menu Items */}
                <View style={styles.menuSection}>
                    {menuItems.map((item, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.menuItem}
                            onPress={() => {
                                onNavigate(item.screen);
                                onClose();
                            }}
                            activeOpacity={0.7}
                        >
                            <View style={styles.menuItemContent}>
                                <Text style={styles.menuIcon}>{item.icon}</Text>
                                <Text style={styles.menuLabel}>{item.label}</Text>
                            </View>
                            {item.badge && (
                                <View style={styles.badge}>
                                    <Text style={styles.badgeText}>{item.badge}</Text>
                                </View>
                            )}
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>

            {/* Sign Out Button */}
            <SafeAreaView edges={['bottom']} style={styles.footer}>
                <TouchableOpacity
                    style={styles.signOutButton}
                    onPress={handleLogout}
                    activeOpacity={0.7}
                    disabled={logoutLoading}
                >
                    <Text style={styles.signOutText}>
                        {logoutLoading ? 'Logging out...' : 'Sign out'}
                    </Text>
                </TouchableOpacity>
            </SafeAreaView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0A0A',
    },
    profileHeader: {
        alignItems: 'center',
        paddingVertical: 24,
        paddingHorizontal: 24,
        borderBottomWidth: 1,
        borderBottomColor: '#1A1A1A',
    },
    profileImage: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#8B9A7A',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    profileInitial: {
        fontSize: 32,
        color: '#000000',
        fontWeight: '600',
    },
    profileInfo: {
        alignItems: 'center',
    },
    profileName: {
        fontFamily: 'Cormorant_300Light',
        fontSize: 22,
        color: '#FFFFFF',
        marginBottom: 4,
        textAlign: 'center',
    },
    profileEmail: {
        fontSize: 14,
        color: '#666666',
        textAlign: 'center',
    },
    darkModeSection: {
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderBottomWidth: 1,
        borderBottomColor: '#1A1A1A',
    },
    darkModeItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    darkModeInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    darkModeIcon: {
        fontSize: 20,
    },
    darkModeLabel: {
        fontSize: 16,
        color: '#FFFFFF',
        fontWeight: '500',
    },
    menuSection: {
        paddingVertical: 8,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        paddingHorizontal: 24,
    },
    menuItemContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    menuIcon: {
        fontSize: 22,
    },
    menuLabel: {
        fontSize: 16,
        color: '#FFFFFF',
        fontWeight: '500',
    },
    badge: {
        backgroundColor: '#C9B896',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    badgeText: {
        fontSize: 11,
        color: '#000000',
        fontWeight: '700',
    },
    footer: {
        padding: 24,
        borderTopWidth: 1,
        borderTopColor: '#1A1A1A',
    },
    signOutButton: {
        backgroundColor: '#1A1A1A',
        borderRadius: 24,
        paddingVertical: 14,
        alignItems: 'center',
    },
    signOutText: {
        fontSize: 16,
        color: '#FFFFFF',
        fontWeight: '600',
    },
});
