import React, { ReactNode } from 'react';
import { View, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from '@/components/ui/text';
import BottomNavbar from './BottomNavbar';

const { width } = Dimensions.get('window');

interface MainAppLayoutProps {
    children: ReactNode;
    activeTab: string;
    onTabChange: (tab: string) => void;
    onMenuPress?: () => void;
}

export default function MainAppLayout({
    children,
    activeTab,
    onTabChange,
    onMenuPress,
}: MainAppLayoutProps) {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header with Menu Button and Logo */}
            <View style={styles.header}>
                {/* Menu Button */}
                <TouchableOpacity onPress={onMenuPress} style={styles.menuButton} activeOpacity={0.7}>
                    <Text style={styles.menuIcon}>☰</Text>
                </TouchableOpacity>

                {/* Centered Logo */}
                <View style={styles.logoContainer}>
                    <Image
                        source={require('../../../assets/logo/logo.png')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                </View>

                {/* Empty spacer for balance */}
                <View style={styles.menuButton} />
            </View>

            {/* Main Content */}
            <View style={styles.content}>{children}</View>

            {/* Bottom Navigation */}
            <SafeAreaView edges={['bottom']} style={styles.bottomNavContainer}>
                <BottomNavbar activeTab={activeTab} onTabChange={onTabChange} />
            </SafeAreaView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#1A1A1A',
    },
    menuButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    menuIcon: {
        fontSize: 24,
        color: '#8B9A7A',
    },
    logoContainer: {
        flex: 1,
        alignItems: 'center',
    },
    logo: {
        width: 36,
        height: 36,
        tintColor: '#8B9A7A',
    },
    content: {
        flex: 1,
    },
    bottomNavContainer: {
        backgroundColor: '#000000',
    },
});
