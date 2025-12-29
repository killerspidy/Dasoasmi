import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFonts, Cormorant_300Light } from '@expo-google-fonts/cormorant';
import { useAuth } from '@/contexts/AuthContext';
import shlokaService from '@/services/shloka.service';

const TAG_SUGGESTIONS = [
    'karma', 'wisdom', 'devotion', 'meditation', 'dharma',
    'knowledge', 'peace', 'truth', 'compassion', 'detachment'
];

export default function AddShlokaScreen({ onTabChange }: { onTabChange?: (tab: string) => void }) {
    const [fontsLoaded] = useFonts({ Cormorant_300Light });
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [tagInput, setTagInput] = useState('');

    const [formData, setFormData] = useState({
        sanskrit: '',
        transliteration: '',
        translation: '',
        meaning: '',
        source: '',
        tags: [] as string[],
    });

    const handleAddTag = (tag: string) => {
        const trimmedTag = tag.trim().toLowerCase();
        if (trimmedTag && !formData.tags.includes(trimmedTag)) {
            setFormData({ ...formData, tags: [...formData.tags, trimmedTag] });
            setTagInput('');
        }
    };

    const handleRemoveTag = (tagToRemove: string) => {
        setFormData({
            ...formData,
            tags: formData.tags.filter(tag => tag !== tagToRemove),
        });
    };

    const handleSave = async () => {
        // Validation
        if (!formData.sanskrit.trim()) {
            Alert.alert('Error', 'Sanskrit text is required');
            return;
        }
        if (!formData.translation.trim()) {
            Alert.alert('Error', 'Translation is required');
            return;
        }
        if (!formData.source.trim()) {
            Alert.alert('Error', 'Source is required');
            return;
        }

        if (!user) {
            Alert.alert('Error', 'You must be logged in');
            return;
        }

        try {
            setLoading(true);
            await shlokaService.createShloka(user.uid, formData);
            Alert.alert('Success', 'Shloka added successfully!');

            // Reset form
            setFormData({
                sanskrit: '',
                transliteration: '',
                translation: '',
                meaning: '',
                source: '',
                tags: [],
            });

            // Navigate to Shlokas tab
            if (onTabChange) {
                onTabChange('shlokas');
            }
        } catch (error: any) {
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
        }
    };

    if (!fontsLoaded) return null;

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.title}>Add Shloka</Text>
            </View>

            {/* Form */}
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.form}>
                    {/* Sanskrit Text */}
                    <View style={styles.field}>
                        <Text style={styles.label}>Sanskrit Text *</Text>
                        <TextInput
                            style={[styles.input, styles.multilineInput]}
                            value={formData.sanskrit}
                            onChangeText={(text) => setFormData({ ...formData, sanskrit: text })}
                            placeholder="Enter Sanskrit text..."
                            placeholderTextColor="#666666"
                            multiline
                            numberOfLines={4}
                        />
                        <Text style={styles.charCount}>{formData.sanskrit.length} characters</Text>
                    </View>

                    {/* Translation */}
                    <View style={styles.field}>
                        <Text style={styles.label}>Translation *</Text>
                        <TextInput
                            style={[styles.input, styles.multilineInput]}
                            value={formData.translation}
                            onChangeText={(text) => setFormData({ ...formData, translation: text })}
                            placeholder="Enter translation..."
                            placeholderTextColor="#666666"
                            multiline
                            numberOfLines={4}
                        />
                    </View>

                    {/* Meaning */}
                    <View style={styles.field}>
                        <Text style={styles.label}>Meaning (Optional)</Text>
                        <TextInput
                            style={[styles.input, styles.multilineInput]}
                            value={formData.meaning}
                            onChangeText={(text) => setFormData({ ...formData, meaning: text })}
                            placeholder="Enter detailed explanation..."
                            placeholderTextColor="#666666"
                            multiline
                            numberOfLines={6}
                        />
                    </View>

                    {/* Source */}
                    <View style={styles.field}>
                        <Text style={styles.label}>Source *</Text>
                        <TextInput
                            style={styles.input}
                            value={formData.source}
                            onChangeText={(text) => setFormData({ ...formData, source: text })}
                            placeholder="e.g., Bhagavad Gita 2.47"
                            placeholderTextColor="#666666"
                        />
                    </View>

                    {/* Tags */}
                    <View style={styles.field}>
                        <Text style={styles.label}>Tags</Text>

                        {/* Tag Input */}
                        <View style={styles.tagInputContainer}>
                            <TextInput
                                style={styles.tagInput}
                                value={tagInput}
                                onChangeText={setTagInput}
                                placeholder="Add a tag..."
                                placeholderTextColor="#666666"
                                onSubmitEditing={() => handleAddTag(tagInput)}
                            />
                            <TouchableOpacity
                                style={styles.addTagButton}
                                onPress={() => handleAddTag(tagInput)}
                            >
                                <Text style={styles.addTagText}>Add</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Tag Suggestions */}
                        <View style={styles.suggestionsContainer}>
                            {TAG_SUGGESTIONS.filter(tag => !formData.tags.includes(tag)).slice(0, 5).map((tag) => (
                                <TouchableOpacity
                                    key={tag}
                                    style={styles.suggestionChip}
                                    onPress={() => handleAddTag(tag)}
                                >
                                    <Text style={styles.suggestionText}>{tag}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* Selected Tags */}
                        {formData.tags.length > 0 && (
                            <View style={styles.selectedTagsContainer}>
                                {formData.tags.map((tag) => (
                                    <View key={tag} style={styles.selectedTag}>
                                        <Text style={styles.selectedTagText}>{tag}</Text>
                                        <TouchableOpacity onPress={() => handleRemoveTag(tag)}>
                                            <Text style={styles.removeTagText}>✕</Text>
                                        </TouchableOpacity>
                                    </View>
                                ))}
                            </View>
                        )}
                    </View>

                    {/* Save Button */}
                    <Button
                        onPress={handleSave}
                        disabled={loading}
                        style={styles.saveButton}
                    >
                        <Text style={styles.saveText}>{loading ? 'Saving...' : 'Save Shloka'}</Text>
                    </Button>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
    },
    header: {
        paddingHorizontal: 24,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#1A1A1A',
    },
    title: {
        fontFamily: 'Cormorant_300Light',
        fontSize: 32,
        color: '#FFFFFF',
    },
    content: {
        flex: 1,
    },
    form: {
        padding: 24,
        gap: 24,
    },
    field: {
        gap: 8,
    },
    label: {
        fontSize: 14,
        color: '#8B9A7A',
        fontWeight: '600',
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
    multilineInput: {
        minHeight: 100,
        textAlignVertical: 'top',
    },
    charCount: {
        fontSize: 12,
        color: '#666666',
        textAlign: 'right',
    },
    tagInputContainer: {
        flexDirection: 'row',
        gap: 8,
    },
    tagInput: {
        flex: 1,
        backgroundColor: '#1A1A1A',
        borderColor: '#2A2A2A',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        color: '#FFFFFF',
    },
    addTagButton: {
        backgroundColor: '#8B9A7A',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,
        justifyContent: 'center',
    },
    addTagText: {
        fontSize: 14,
        color: '#000000',
        fontWeight: '600',
    },
    suggestionsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 8,
    },
    suggestionChip: {
        backgroundColor: '#2A2A2A',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    suggestionText: {
        fontSize: 12,
        color: '#8B9A7A',
    },
    selectedTagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 12,
    },
    selectedTag: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#8B9A7A',
        paddingLeft: 12,
        paddingRight: 8,
        paddingVertical: 6,
        borderRadius: 12,
        gap: 6,
    },
    selectedTagText: {
        fontSize: 12,
        color: '#000000',
        fontWeight: '600',
    },
    removeTagText: {
        fontSize: 14,
        color: '#000000',
    },
    saveButton: {
        backgroundColor: '#8B9A7A',
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 8,
    },
    saveText: {
        fontSize: 16,
        color: '#000000',
        fontWeight: '600',
    },
});
