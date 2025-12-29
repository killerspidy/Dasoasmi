import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import SplashScreen from '../screens/splash/SplashScreen';
import HomeScreen from '../screens/main/HomeScreen';
import YourShlokasScreen from '../screens/main/YourShlokasScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';
import AddShlokaScreen from '../screens/main/AddShlokaScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';
import MainAppLayout from '../components/layouts/app/MainAppLayout';
import Sidebar from '../components/layouts/app/Sidebar';
import { NAV_THEME } from '../themes/theme';
import { useColorScheme } from 'react-native';
import { Text } from '@/components/ui/text';
import { useAuth } from '@/contexts/AuthContext';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

// Placeholder Explore Screen
function ExploreScreen() {
    return (
        <View style={styles.placeholderContainer}>
            <Text style={styles.placeholderText}>Explore Screen</Text>
            <Text style={styles.placeholderSubtext}>Coming soon...</Text>
        </View>
    );
}

// Main App with Drawer and Bottom Tabs
function MainApp() {
    const [activeTab, setActiveTab] = useState('home');

    const renderScreen = () => {
        switch (activeTab) {
            case 'home':
                return <HomeScreen />;
            case 'shlokas':
                return <YourShlokasScreen />;
            case 'add':
                return <AddShlokaScreen onTabChange={setActiveTab} />;
            case 'explore':
                return <ExploreScreen />;
            case 'profile':
                return <ProfileScreen />;
            case 'settings':
                return <SettingsScreen />;
            default:
                return <HomeScreen />;
        }
    };

    return (
        <Drawer.Navigator
            drawerContent={(props) => (
                <Sidebar
                    onClose={() => props.navigation.closeDrawer()}
                    onNavigate={(screen) => {
                        if (screen === 'Settings') setActiveTab('settings');
                        props.navigation.closeDrawer();
                    }}
                />
            )}
            screenOptions={{
                headerShown: false,
                drawerStyle: {
                    width: '70%',
                    backgroundColor: '#0A0A0A',
                },
                overlayColor: 'rgba(0, 0, 0, 0.7)',
            }}
        >
            <Drawer.Screen name="MainContent">
                {({ navigation }) => (
                    <MainAppLayout
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                        onMenuPress={() => navigation.openDrawer()}
                    >
                        {renderScreen()}
                    </MainAppLayout>
                )}
            </Drawer.Screen>
        </Drawer.Navigator>
    );
}

export default function RootNavigator() {
    const [showSplash, setShowSplash] = useState(true);
    const colorScheme = useColorScheme();
    const { user, loading } = useAuth();

    const handleSplashFinish = () => {
        setShowSplash(false);
    };

    if (showSplash) {
        return <SplashScreen onFinish={handleSplashFinish} />;
    }

    // Show loading state while checking auth
    if (loading) {
        return null;
    }

    return (
        <View style={styles.container}>
            <NavigationContainer theme={NAV_THEME[colorScheme ?? 'dark']}>
                <Stack.Navigator
                    screenOptions={{
                        headerShown: false,
                        contentStyle: { backgroundColor: '#000000' },
                        presentation: 'card',
                    }}
                >
                    {user ? (
                        // User is authenticated - show main app
                        <Stack.Screen name="Main" component={MainApp} />
                    ) : (
                        // User is not authenticated - show auth screens
                        <>
                            <Stack.Screen name="Login" component={LoginScreen} />
                            <Stack.Screen name="Register" component={RegisterScreen} />
                            <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
                        </>
                    )}
                </Stack.Navigator>
            </NavigationContainer>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
    },
    placeholderContainer: {
        flex: 1,
        backgroundColor: '#000000',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    placeholderText: {
        fontSize: 24,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    placeholderSubtext: {
        fontSize: 16,
        color: '#666666',
    },
});
