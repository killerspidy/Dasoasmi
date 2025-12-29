import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';

interface TabButtonProps {
    label: string;
    icon: string;
    isActive: boolean;
    onPress: () => void;
    isCenter?: boolean;
}

function TabButton({ label, icon, isActive, onPress, isCenter }: TabButtonProps) {
    if (isCenter) {
        return (
            <TouchableOpacity style={styles.centerButton} onPress={onPress} activeOpacity={0.8}>
                <View style={styles.centerButtonInner}>
                    <Text style={styles.centerIcon}>{icon}</Text>
                </View>
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity style={styles.tabButton} onPress={onPress} activeOpacity={0.7}>
            <Text style={[styles.icon, isActive && styles.iconActive]}>{icon}</Text>
            <Text style={[styles.label, isActive && styles.labelActive]}>{label}</Text>
        </TouchableOpacity>
    );
}

interface BottomNavbarProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

export default function BottomNavbar({ activeTab, onTabChange }: BottomNavbarProps) {
    const tabs = [
        { key: 'home', label: 'Home', icon: '🏠' },
        { key: 'shlokas', label: 'Shlokas', icon: '📿' },
        { key: 'add', label: '', icon: '➕', isCenter: true },
        { key: 'explore', label: 'Explore', icon: '🔍' },
        { key: 'profile', label: 'Profile', icon: '👤' },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.navbar}>
                {tabs.map((tab) => (
                    <TabButton
                        key={tab.key}
                        label={tab.label}
                        icon={tab.icon}
                        isActive={activeTab === tab.key}
                        onPress={() => onTabChange(tab.key)}
                        isCenter={tab.isCenter}
                    />
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#000000',
        borderTopWidth: 1,
        borderTopColor: '#1A1A1A',
    },
    navbar: {
        flexDirection: 'row',
        height: 60,
        paddingBottom: 8,
        alignItems: 'center',
    },
    tabButton: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 4,
    },
    icon: {
        fontSize: 24,
        opacity: 0.5,
    },
    iconActive: {
        opacity: 1,
    },
    label: {
        fontSize: 11,
        color: '#666666',
        fontWeight: '500',
    },
    labelActive: {
        color: '#8B9A7A',
    },
    centerButton: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: -20,
    },
    centerButtonInner: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#8B9A7A',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    centerIcon: {
        fontSize: 32,
        color: '#000000',
        fontWeight: '600',
    },
});
