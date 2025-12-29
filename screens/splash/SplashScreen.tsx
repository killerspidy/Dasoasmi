import React, { useEffect, useState } from 'react';
import { View, Image, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { useFonts, Cormorant_300Light } from '@expo-google-fonts/cormorant';
import * as SplashScreenExpo from 'expo-splash-screen';

const { width } = Dimensions.get('window');

// Keep the splash screen visible while we fetch resources
SplashScreenExpo.preventAutoHideAsync();

interface SplashScreenProps {
    onFinish?: () => void;
}

export default function SplashScreen({ onFinish }: SplashScreenProps) {
    const [fontsLoaded] = useFonts({
        Cormorant_300Light,
    });

    const fadeAnim = new Animated.Value(0);
    const scaleAnim = new Animated.Value(0.95);
    const [animationComplete, setAnimationComplete] = useState(false);

    useEffect(() => {
        if (fontsLoaded) {
            // Hide the expo splash screen
            SplashScreenExpo.hideAsync();

            // Start animations
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 1200,
                    useNativeDriver: true,
                }),
                Animated.spring(scaleAnim, {
                    toValue: 1,
                    tension: 20,
                    friction: 7,
                    useNativeDriver: true,
                }),
            ]).start(() => {
                setAnimationComplete(true);
            });
        }
    }, [fontsLoaded]);

    useEffect(() => {
        if (animationComplete) {
            // Navigate to main screen after animation completes + delay
            const timer = setTimeout(() => {
                onFinish?.();
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [animationComplete, onFinish]);

    if (!fontsLoaded) {
        return null;
    }

    return (
        <View style={styles.container}>
            <Animated.View
                style={[
                    styles.content,
                    {
                        opacity: fadeAnim,
                        transform: [{ scale: scaleAnim }],
                    },
                ]}
            >
                {/* Logo */}
                <Image
                    source={require('../../assets/logo/logo.png')}
                    style={styles.logo}
                    resizeMode="contain"
                />

                {/* App Name */}
                <Text style={styles.appName}>dasoasmi</Text>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000', // Pure black background
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 60, // Breathing space on sides
    },
    logo: {
        width: width * 0.45, // 45% of screen width for balanced presence
        height: width * 0.45,
        marginBottom: 48, // Generous spacing between logo and text
        tintColor: '#8B9A7A', // Muted sage green tone
        // For multi-color support, remove tintColor and ensure logo.png has the green/gold colors
    },
    appName: {
        fontSize: 28,
        fontFamily: 'Cormorant_300Light', // Elegant serif font
        color: '#C9B896', // Muted gold tone
        letterSpacing: 8, // Generous letter spacing for calm, spacious feel
        textTransform: 'lowercase',
        textAlign: 'center',
    },
});
