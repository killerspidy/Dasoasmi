import React, { useState } from 'react';
import { View, Modal, StyleSheet, TouchableOpacity, ScrollView, Alert, Image, Platform, TextInput } from 'react-native';
import { Text } from '@/components/ui/text';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useFonts, Cormorant_300Light } from '@expo-google-fonts/cormorant';
import * as ImagePicker from 'expo-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';

interface EditProfileModalProps {
    visible: boolean;
    onClose: () => void;
    onSave: (data: ProfileData) => Promise<void>;
    currentData: ProfileData;
}

export interface ProfileData {
    fullName: string;
    profilePhotoURL?: string;
    gender?: string;
    dateOfBirth?: string;
    country?: string;
    location?: string;
}

// Popular countries list
const COUNTRIES = [
    'Afghanistan', 'Albania', 'Algeria', 'Argentina', 'Australia', 'Austria', 'Bangladesh', 'Belgium',
    'Brazil', 'Canada', 'Chile', 'China', 'Colombia', 'Denmark', 'Egypt', 'Finland', 'France',
    'Germany', 'Greece', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel', 'Italy',
    'Japan', 'Kenya', 'Malaysia', 'Mexico', 'Netherlands', 'New Zealand', 'Nigeria', 'Norway',
    'Pakistan', 'Peru', 'Philippines', 'Poland', 'Portugal', 'Russia', 'Saudi Arabia', 'Singapore',
    'South Africa', 'South Korea', 'Spain', 'Sweden', 'Switzerland', 'Thailand', 'Turkey',
    'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Vietnam'
].sort();

export default function EditProfileModal({ visible, onClose, onSave, currentData }: EditProfileModalProps) {
    const [fontsLoaded] = useFonts({ Cormorant_300Light });
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<ProfileData>(currentData);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showCountryPicker, setShowCountryPicker] = useState(false);
    const [countrySearch, setCountrySearch] = useState('');
    const [selectedImage, setSelectedImage] = useState<string | undefined>(currentData.profilePhotoURL);

    const pickImage = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (status !== 'granted') {
            Alert.alert('Permission needed', 'Please grant camera roll permissions');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });

        if (!result.canceled && result.assets[0]) {
            setSelectedImage(result.assets[0].uri);
            setFormData({ ...formData, profilePhotoURL: result.assets[0].uri });
        }
    };

    const handleDateChange = (event: any, selectedDate?: Date) => {
        setShowDatePicker(Platform.OS === 'ios');
        if (selectedDate) {
            const formattedDate = selectedDate.toLocaleDateString('en-GB'); // DD/MM/YYYY
            setFormData({ ...formData, dateOfBirth: formattedDate });
        }
    };

    const handleCountrySelect = (country: string) => {
        setFormData({ ...formData, country });
        setShowCountryPicker(false);
        setCountrySearch('');
    };

    const filteredCountries = COUNTRIES.filter(country =>
        country.toLowerCase().includes(countrySearch.toLowerCase())
    );

    const handleSave = async () => {
        if (!formData.fullName.trim()) {
            Alert.alert('Error', 'Full name is required');
            return;
        }

        try {
            setLoading(true);
            await onSave(formData);
            onClose();
        } catch (error: any) {
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
        }
    };

    if (!fontsLoaded) return null;

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.modal}>
                    <View style={styles.header}>
                        <Text style={styles.title}>Edit Profile</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Text style={styles.closeText}>✕</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                        <View style={styles.form}>
                            {/* Profile Photo */}
                            <View style={styles.photoSection}>
                                <View style={styles.avatarContainer}>
                                    {selectedImage ? (
                                        <Image source={{ uri: selectedImage }} style={styles.avatar} />
                                    ) : (
                                        <View style={styles.avatarPlaceholder}>
                                            <Text style={styles.avatarText}>
                                                {formData.fullName.charAt(0).toUpperCase()}
                                            </Text>
                                        </View>
                                    )}
                                    <TouchableOpacity style={styles.cameraButton} onPress={pickImage}>
                                        <Text style={styles.cameraIcon}>📷</Text>
                                    </TouchableOpacity>
                                </View>
                                <Text style={styles.photoHint}>Tap camera to change photo</Text>
                            </View>

                            {/* Full Name */}
                            <View style={styles.field}>
                                <Text style={styles.label}>Full Name *</Text>
                                <Input
                                    value={formData.fullName}
                                    onChangeText={(text) => setFormData({ ...formData, fullName: text })}
                                    placeholder="Enter your full name"
                                    style={styles.input}
                                    placeholderTextColor="#666666"
                                />
                            </View>

                            {/* Gender */}
                            <View style={styles.field}>
                                <Text style={styles.label}>Gender</Text>
                                <View style={styles.genderContainer}>
                                    {['Male', 'Female', 'Other'].map((option) => (
                                        <TouchableOpacity
                                            key={option}
                                            style={[
                                                styles.genderOption,
                                                formData.gender === option && styles.genderOptionActive,
                                            ]}
                                            onPress={() => setFormData({ ...formData, gender: option })}
                                        >
                                            <Text
                                                style={[
                                                    styles.genderText,
                                                    formData.gender === option && styles.genderTextActive,
                                                ]}
                                            >
                                                {option}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>

                            {/* Date of Birth */}
                            <View style={styles.field}>
                                <Text style={styles.label}>Date of Birth</Text>
                                {Platform.OS === 'web' ? (
                                    <View style={styles.pickerButton}>
                                        <input
                                            type="date"
                                            value={formData.dateOfBirth ? formData.dateOfBirth.split('/').reverse().join('-') : ''}
                                            onChange={(e) => {
                                                const date = new Date(e.target.value);
                                                const formattedDate = date.toLocaleDateString('en-GB');
                                                setFormData({ ...formData, dateOfBirth: formattedDate });
                                            }}
                                            max={new Date().toISOString().split('T')[0]}
                                            style={{
                                                backgroundColor: 'transparent',
                                                border: 'none',
                                                outline: 'none',
                                                fontSize: 16,
                                                color: '#FFFFFF',
                                                width: '100%',
                                                fontFamily: 'inherit',
                                            }}
                                        />
                                    </View>
                                ) : (
                                    <>
                                        <TouchableOpacity
                                            style={styles.pickerButton}
                                            onPress={() => setShowDatePicker(true)}
                                        >
                                            <Text style={formData.dateOfBirth ? styles.pickerTextFilled : styles.pickerText}>
                                                {formData.dateOfBirth || 'Select date'}
                                            </Text>
                                            <Text style={styles.pickerIcon}>📅</Text>
                                        </TouchableOpacity>
                                        {showDatePicker && (
                                            <DateTimePicker
                                                value={formData.dateOfBirth ? new Date(formData.dateOfBirth.split('/').reverse().join('-')) : new Date()}
                                                mode="date"
                                                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                                onChange={handleDateChange}
                                                maximumDate={new Date()}
                                            />
                                        )}
                                    </>
                                )}
                            </View>

                            {/* Country */}
                            <View style={styles.field}>
                                <Text style={styles.label}>Country</Text>
                                <TouchableOpacity
                                    style={styles.pickerButton}
                                    onPress={() => setShowCountryPicker(true)}
                                >
                                    <Text style={formData.country ? styles.pickerTextFilled : styles.pickerText}>
                                        {formData.country || 'Select country'}
                                    </Text>
                                    <Text style={styles.pickerIcon}>🌍</Text>
                                </TouchableOpacity>
                            </View>

                            {/* Location */}
                            <View style={styles.field}>
                                <Text style={styles.label}>Location</Text>
                                <Input
                                    value={formData.location}
                                    onChangeText={(text) => setFormData({ ...formData, location: text })}
                                    placeholder="City, State"
                                    style={styles.input}
                                    placeholderTextColor="#666666"
                                />
                            </View>
                        </View>
                    </ScrollView>

                    <View style={styles.footer}>
                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={onClose}
                            disabled={loading}
                        >
                            <Text style={styles.cancelText}>Cancel</Text>
                        </TouchableOpacity>
                        <Button
                            onPress={handleSave}
                            disabled={loading}
                            style={styles.saveButton}
                        >
                            <Text style={styles.saveText}>{loading ? 'Saving...' : 'Save Changes'}</Text>
                        </Button>
                    </View>
                </View>
            </View>

            {/* Country Picker Modal */}
            <Modal
                visible={showCountryPicker}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setShowCountryPicker(false)}
            >
                <View style={styles.overlay}>
                    <View style={styles.countryModal}>
                        <View style={styles.header}>
                            <Text style={styles.title}>Select Country</Text>
                            <TouchableOpacity onPress={() => setShowCountryPicker(false)} style={styles.closeButton}>
                                <Text style={styles.closeText}>✕</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.searchContainer}>
                            <TextInput
                                style={styles.searchInput}
                                placeholder="Search countries..."
                                placeholderTextColor="#666666"
                                value={countrySearch}
                                onChangeText={setCountrySearch}
                                autoFocus
                            />
                        </View>

                        <ScrollView style={styles.countryList}>
                            {filteredCountries.map((country) => (
                                <TouchableOpacity
                                    key={country}
                                    style={styles.countryItem}
                                    onPress={() => handleCountrySelect(country)}
                                >
                                    <Text style={styles.countryText}>{country}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        justifyContent: 'flex-end',
    },
    modal: {
        backgroundColor: '#0A0A0A',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        maxHeight: '90%',
    },
    countryModal: {
        backgroundColor: '#0A0A0A',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        maxHeight: '80%',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 24,
        borderBottomWidth: 1,
        borderBottomColor: '#1A1A1A',
    },
    title: {
        fontFamily: 'Cormorant_300Light',
        fontSize: 24,
        color: '#FFFFFF',
    },
    closeButton: {
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeText: {
        fontSize: 24,
        color: '#666666',
    },
    content: {
        maxHeight: 500,
    },
    form: {
        padding: 24,
        gap: 20,
    },
    photoSection: {
        alignItems: 'center',
        marginBottom: 8,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 8,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
    },
    avatarPlaceholder: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#8B9A7A',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: 40,
        color: '#000000',
        fontWeight: '600',
    },
    cameraButton: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#8B9A7A',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: '#0A0A0A',
    },
    cameraIcon: {
        fontSize: 18,
    },
    photoHint: {
        fontSize: 12,
        color: '#666666',
    },
    field: {
        gap: 8,
    },
    label: {
        fontSize: 14,
        color: '#8B9A7A',
        fontWeight: '500',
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
    },
    genderContainer: {
        flexDirection: 'row',
        gap: 12,
    },
    genderOption: {
        flex: 1,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 8,
        backgroundColor: '#1A1A1A',
        borderWidth: 1,
        borderColor: '#2A2A2A',
        alignItems: 'center',
    },
    genderOptionActive: {
        backgroundColor: '#8B9A7A',
        borderColor: '#8B9A7A',
    },
    genderText: {
        fontSize: 14,
        color: '#666666',
        fontWeight: '500',
    },
    genderTextActive: {
        color: '#000000',
    },
    pickerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#1A1A1A',
        borderColor: '#2A2A2A',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 14,
    },
    pickerText: {
        fontSize: 16,
        color: '#666666',
    },
    pickerTextFilled: {
        fontSize: 16,
        color: '#FFFFFF',
    },
    pickerIcon: {
        fontSize: 18,
    },
    searchContainer: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#1A1A1A',
    },
    searchInput: {
        backgroundColor: '#1A1A1A',
        borderColor: '#2A2A2A',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        color: '#FFFFFF',
    },
    countryList: {
        maxHeight: 400,
    },
    countryItem: {
        paddingHorizontal: 24,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#1A1A1A',
    },
    countryText: {
        fontSize: 16,
        color: '#FFFFFF',
    },
    footer: {
        flexDirection: 'row',
        padding: 24,
        gap: 12,
        borderTopWidth: 1,
        borderTopColor: '#1A1A1A',
    },
    cancelButton: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 8,
        backgroundColor: '#1A1A1A',
        alignItems: 'center',
    },
    cancelText: {
        fontSize: 16,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    saveButton: {
        flex: 1,
        backgroundColor: '#8B9A7A',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    saveText: {
        fontSize: 16,
        color: '#000000',
        fontWeight: '600',
    },
});
