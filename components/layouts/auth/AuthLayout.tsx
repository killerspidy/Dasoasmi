import React, { ReactNode } from 'react';
import {
    View,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Image,
    StyleSheet,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

interface AuthLayoutProps {
    children: ReactNode;
    showLogo?: boolean;
}

export default function AuthLayout({ children, showLogo = true }: AuthLayoutProps) {
    return (
        <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={styles.container}
                keyboardVerticalOffset={0}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                >
                    {/* Logo */}
                    {showLogo && (
                        <View style={styles.logoContainer}>
                            <Image
                                source={require('../../../assets/logo/logo.png')}
                                style={styles.logo}
                                resizeMode="contain"
                            />
                        </View>
                    )}

                    {/* Content */}
                    {children}
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#000000',
    },
    container: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: height * 0.12, // Fixed top padding instead of centering
        paddingBottom: 24,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 32,
    },
    logo: {
        width: width * 0.2,
        height: width * 0.2,
        tintColor: '#8B9A7A',
    },
});
