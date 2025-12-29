import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFonts, Cormorant_300Light } from '@expo-google-fonts/cormorant';
import { useAuth } from '@/contexts/AuthContext';
import AuthLayout from '@/components/layouts/auth/AuthLayout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

export default function RegisterScreen() {
    const navigation = useNavigation();
    const { signUp } = useAuth();
    const [fontsLoaded] = useFonts({ Cormorant_300Light });

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
    });
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        if (!formData.fullName || !formData.email || !formData.password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        try {
            setLoading(true);
            await signUp(formData.email, formData.password, formData.fullName);
            navigation.navigate('Main' as never);
        } catch (error: any) {
            Alert.alert('Registration Failed', error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSocialLogin = (provider: string) => {
        // TODO: Implement social login
        console.log(`Sign up with ${provider}`);
    };

    if (!fontsLoaded) {
        return null;
    }

    return (
        <AuthLayout>
            <View style={styles.container}>
                {/* Heading */}
                <Text style={styles.heading}>Create Account</Text>

                {/* Form */}
                <View style={styles.form}>
                    <Input
                        placeholder="Full Name"
                        value={formData.fullName}
                        onChangeText={(text) => setFormData({ ...formData, fullName: text })}
                        autoCapitalize="words"
                        autoComplete="name"
                        style={styles.input}
                        placeholderTextColor="#666666"
                    />

                    <Input
                        placeholder="Email"
                        value={formData.email}
                        onChangeText={(text) => setFormData({ ...formData, email: text })}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoComplete="email"
                        style={styles.input}
                        placeholderTextColor="#666666"
                    />

                    <Input
                        placeholder="Password"
                        value={formData.password}
                        onChangeText={(text) => setFormData({ ...formData, password: text })}
                        secureTextEntry
                        autoCapitalize="none"
                        autoComplete="password-new"
                        style={styles.input}
                        placeholderTextColor="#666666"
                    />

                    <Button
                        onPress={handleRegister}
                        disabled={loading}
                        style={styles.button}
                    >
                        {loading ? (
                            <ActivityIndicator color="#000000" />
                        ) : (
                            <Text style={styles.buttonText}>Create Account</Text>
                        )}
                    </Button>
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

                {/* Divider */}
                <View style={styles.divider}>
                    <View style={styles.dividerLine} />
                    <Text style={styles.dividerText}>or</Text>
                    <View style={styles.dividerLine} />
                </View>

                {/* Sign In Link */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>Already have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Login' as never)}>
                        <Text style={styles.linkText}>Sign In</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </AuthLayout>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 20,
    },
    heading: {
        fontFamily: 'Cormorant_300Light',
        fontSize: 32,
        color: '#FFFFFF',
        textAlign: 'center',
        marginBottom: 4,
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
        gap: 14,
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
        marginTop: 4,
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
    linkText: {
        fontSize: 14,
        color: '#C9B896',
        fontWeight: '500',
    },
});
