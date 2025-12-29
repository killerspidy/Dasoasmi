import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFonts, Cormorant_300Light } from '@expo-google-fonts/cormorant';
import { useAuth } from '@/contexts/AuthContext';
import AuthLayout from '@/components/layouts/auth/AuthLayout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

export default function LoginScreen() {
    const navigation = useNavigation();
    const { signIn } = useAuth();
    const [fontsLoaded] = useFonts({ Cormorant_300Light });

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        try {
            setLoading(true);
            await signIn(email, password);
            navigation.navigate('Main' as never);
        } catch (error: any) {
            Alert.alert('Login Failed', error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSocialLogin = (provider: string) => {
        // TODO: Implement social login
        console.log(`Login with ${provider}`);
    };

    if (!fontsLoaded) {
        return null;
    }

    return (
        <AuthLayout>
            <View style={styles.container}>
                {/* Heading */}
                <Text style={styles.heading}>Welcome Back</Text>

                {/* Form */}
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

                    <Input
                        placeholder="Password"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        autoCapitalize="none"
                        autoComplete="password"
                        style={styles.input}
                        placeholderTextColor="#666666"
                    />

                    <TouchableOpacity
                        onPress={() => navigation.navigate('ForgotPassword' as never)}
                        style={styles.forgotPassword}
                    >
                        <Text style={styles.linkText}>Forgot Password?</Text>
                    </TouchableOpacity>

                    <Button
                        onPress={handleLogin}
                        disabled={loading}
                        style={styles.button}
                    >
                        {loading ? (
                            <ActivityIndicator color="#000000" />
                        ) : (
                            <Text style={styles.buttonText}>Sign In</Text>
                        )}
                    </Button>
                </View>


                {/* Divider */}
                <View style={styles.divider}>
                    <View style={styles.dividerLine} />
                    <Text style={styles.dividerText}>or</Text>
                    <View style={styles.dividerLine} />
                </View>

                {/* Social Login Buttons */}
                <View style={styles.socialContainer}>
                    <TouchableOpacity
                        style={styles.socialButton}
                        onPress={() => handleSocialLogin('Google')}
                    >
                        <Text style={styles.socialButtonText}>G</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.socialButton}
                        onPress={() => handleSocialLogin('Facebook')}
                    >
                        <Text style={styles.socialButtonText}>f</Text>
                    </TouchableOpacity>
                </View>


                {/* Sign Up Link */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>Don't have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Register' as never)}>
                        <Text style={styles.linkText}>Sign Up</Text>
                    </TouchableOpacity>
                </View>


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
        marginBottom: 8,
    },
    socialContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 16,
    },
    socialButton: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#1A1A1A',
        borderWidth: 1,
        borderColor: '#2A2A2A',
        justifyContent: 'center',
        alignItems: 'center',
    },
    socialButtonText: {
        fontSize: 24,
        color: '#C9B896',
        fontWeight: '600',
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#2A2A2A',
    },
    dividerText: {
        fontSize: 14,
        color: '#666666',
    },
    form: {
        gap: 16,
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
    forgotPassword: {
        alignSelf: 'flex-end',
        marginTop: -8,
    },
    linkText: {
        fontSize: 14,
        color: '#C9B896',
        fontWeight: '500',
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
    footerText: {
        fontSize: 14,
        color: '#A0A0A0',
    },
});
