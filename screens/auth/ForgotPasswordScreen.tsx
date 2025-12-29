import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFonts, Cormorant_300Light } from '@expo-google-fonts/cormorant';
import AuthLayout from '@/components/layouts/auth/AuthLayout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

export default function ForgotPasswordScreen() {
    const navigation = useNavigation();
    const [fontsLoaded] = useFonts({ Cormorant_300Light });

    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleResetPassword = async () => {
        setLoading(true);
        // TODO: Implement actual password reset logic
        setTimeout(() => {
            setLoading(false);
            setSuccess(true);
        }, 1500);
    };

    if (!fontsLoaded) {
        return null;
    }

    return (
        <AuthLayout showLogo={!success}>
            <View style={styles.container}>
                {success ? (
                    /* Success State */
                    <View style={styles.successContainer}>
                        <Text style={styles.successIcon}>✓</Text>
                        <Text style={styles.heading}>Check Your Email</Text>
                        <Text style={styles.successText}>
                            We've sent password reset instructions to your email address.
                        </Text>
                        <Button
                            onPress={() => navigation.navigate('Login' as never)}
                            style={styles.button}
                        >
                            <Text style={styles.buttonText}>Back to Sign In</Text>
                        </Button>
                    </View>
                ) : (
                    /* Form State */
                    <>
                        <Text style={styles.heading}>Reset Password</Text>
                        <Text style={styles.subtitle}>
                            Enter your email to receive reset instructions
                        </Text>

                        <View style={styles.form}>
                            <Input
                                placeholder="Email"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                autoComplete="email"
                                style={styles.input}
                                placeholderTextColor="#666666"
                            />

                            <Button
                                onPress={handleResetPassword}
                                disabled={loading}
                                style={styles.button}
                            >
                                {loading ? (
                                    <ActivityIndicator color="#000000" />
                                ) : (
                                    <Text style={styles.buttonText}>Send Reset Link</Text>
                                )}
                            </Button>
                        </View>

                        <View style={styles.footer}>
                            <TouchableOpacity onPress={() => navigation.navigate('Login' as never)}>
                                <Text style={styles.linkText}>← Back to Sign In</Text>
                            </TouchableOpacity>
                        </View>
                    </>
                )}
            </View>
        </AuthLayout>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 24,
    },
    heading: {
        fontFamily: 'Cormorant_300Light',
        fontSize: 32,
        color: '#FFFFFF',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 15,
        color: '#A0A0A0',
        textAlign: 'center',
        lineHeight: 22,
    },
    form: {
        gap: 16,
        marginTop: 8,
    },
    input: {
        backgroundColor: '#1A1A1A',
        borderColor: '#2A2A2A',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
        color: '#FFFFFF',
        height: 52,
    },
    button: {
        backgroundColor: '#8B9A7A',
        height: 52,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        fontSize: 16,
        color: '#000000',
        fontWeight: '600',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    linkText: {
        fontSize: 14,
        color: '#C9B896',
        fontWeight: '500',
    },
    successContainer: {
        alignItems: 'center',
        gap: 20,
    },
    successIcon: {
        fontSize: 64,
        color: '#8B9A7A',
    },
    successText: {
        fontSize: 15,
        color: '#A0A0A0',
        textAlign: 'center',
        lineHeight: 22,
    },
});
