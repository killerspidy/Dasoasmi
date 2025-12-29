import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, Platform, Image } from 'react-native';
import { Text } from '@/components/ui/text';
import { useFonts, Cormorant_300Light } from '@expo-google-fonts/cormorant';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/contexts/AuthContext';
import EditProfileModal, { ProfileData } from '@/components/modals/EditProfileModal';

export default function ProfileScreen() {
    const [fontsLoaded] = useFonts({ Cormorant_300Light });
    const { userProfile, updateProfile, signOut } = useAuth();
    const [editModalVisible, setEditModalVisible] = useState(false);
    const [logoutLoading, setLogoutLoading] = useState(false);

    const handleEditProfile = async (data: ProfileData) => {
        try {
            await updateProfile(data);
            // Show success message - you can add a toast here
            console.log('Profile updated successfully');
        } catch (error: any) {
            console.error('Profile update error:', error);
            throw error;
        }
    };

    const handleLogout = async () => {
        try {
            setLogoutLoading(true);
            console.log('Logging out...');
            await signOut();
            console.log('Signed out successfully');

            // Force reload on web to clear navigation state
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

    if (!fontsLoaded || !userProfile) {
        return null;
    }

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.title}>Profile</Text>
                    <TouchableOpacity
                        style={styles.editButton}
                        onPress={() => setEditModalVisible(true)}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.editIcon}>✏️</Text>
                    </TouchableOpacity>
                </View>

                {/* Profile Card */}
                <View style={styles.profileCard}>
                    {userProfile.profilePhotoURL ? (
                        <Image source={{ uri: userProfile.profilePhotoURL }} style={styles.avatar} />
                    ) : (
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>
                                {userProfile.fullName.charAt(0).toUpperCase()}
                            </Text>
                        </View>
                    )}
                    <Text style={styles.name}>{userProfile.fullName}</Text>
                    <Text style={styles.email}>{userProfile.email}</Text>
                </View>

                {/* Stats */}
                <View style={styles.statsContainer}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{userProfile.stats.shlokasCount}</Text>
                        <Text style={styles.statLabel}>Shlokas</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{userProfile.stats.daysStreak}</Text>
                        <Text style={styles.statLabel}>Days Streak</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{userProfile.stats.favoritesCount}</Text>
                        <Text style={styles.statLabel}>Favorites</Text>
                    </View>
                </View>

                {/* Personal Details */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Personal Details</Text>
                    <View style={styles.detailsCard}>
                        {userProfile.gender && (
                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>Gender</Text>
                                <Text style={styles.detailValue}>{userProfile.gender}</Text>
                            </View>
                        )}
                        {userProfile.dateOfBirth && (
                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>Date of Birth</Text>
                                <Text style={styles.detailValue}>{userProfile.dateOfBirth}</Text>
                            </View>
                        )}
                        {userProfile.country && (
                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>Country</Text>
                                <Text style={styles.detailValue}>{userProfile.country}</Text>
                            </View>
                        )}
                        {userProfile.location && (
                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>Location</Text>
                                <Text style={styles.detailValue}>{userProfile.location}</Text>
                            </View>
                        )}
                        {!userProfile.gender && !userProfile.dateOfBirth && !userProfile.country && !userProfile.location && (
                            <Text style={styles.emptyText}>No personal details added yet</Text>
                        )}
                    </View>
                </View>

                {/* Logout Button */}
                <TouchableOpacity
                    style={[styles.logoutButton, logoutLoading && styles.logoutButtonDisabled]}
                    onPress={handleLogout}
                    activeOpacity={0.7}
                    disabled={logoutLoading}
                >
                    <Text style={styles.logoutIcon}>🚪</Text>
                    <Text style={styles.logoutText}>{logoutLoading ? 'Logging out...' : 'Logout'}</Text>
                </TouchableOpacity>
            </ScrollView>

            {/* Edit Profile Modal */}
            <EditProfileModal
                visible={editModalVisible}
                onClose={() => setEditModalVisible(false)}
                onSave={handleEditProfile}
                currentData={{
                    fullName: userProfile.fullName,
                    profilePhotoURL: userProfile.profilePhotoURL,
                    gender: userProfile.gender,
                    dateOfBirth: userProfile.dateOfBirth,
                    country: userProfile.country,
                    location: userProfile.location,
                }}
            />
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    title: {
        fontFamily: 'Cormorant_300Light',
        fontSize: 32,
        color: '#FFFFFF',
    },
    editButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#1A1A1A',
        justifyContent: 'center',
        alignItems: 'center',
    },
    editIcon: {
        fontSize: 18,
    },
    profileCard: {
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#1A1A1A',
        borderRadius: 16,
        gap: 12,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#8B9A7A',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    avatarText: {
        fontSize: 32,
        color: '#000000',
        fontWeight: '600',
    },
    name: {
        fontFamily: 'Cormorant_300Light',
        fontSize: 24,
        color: '#FFFFFF',
    },
    email: {
        fontSize: 14,
        color: '#666666',
    },
    statsContainer: {
        flexDirection: 'row',
        backgroundColor: '#1A1A1A',
        borderRadius: 16,
        padding: 20,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
        gap: 4,
    },
    statValue: {
        fontSize: 24,
        color: '#8B9A7A',
        fontWeight: '600',
    },
    statLabel: {
        fontSize: 12,
        color: '#666666',
    },
    statDivider: {
        width: 1,
        backgroundColor: '#2A2A2A',
    },
    section: {
        gap: 12,
    },
    sectionTitle: {
        fontSize: 18,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    detailsCard: {
        backgroundColor: '#1A1A1A',
        borderRadius: 16,
        padding: 20,
        gap: 16,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    detailLabel: {
        fontSize: 14,
        color: '#666666',
    },
    detailValue: {
        fontSize: 14,
        color: '#FFFFFF',
        fontWeight: '500',
    },
    emptyText: {
        fontSize: 14,
        color: '#666666',
        textAlign: 'center',
        fontStyle: 'italic',
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        backgroundColor: '#1A1A1A',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#D97777',
        gap: 12,
        marginTop: 8,
    },
    logoutButtonDisabled: {
        opacity: 0.5,
    },
    logoutIcon: {
        fontSize: 20,
    },
    logoutText: {
        fontSize: 16,
        color: '#D97777',
        fontWeight: '600',
    },
});
