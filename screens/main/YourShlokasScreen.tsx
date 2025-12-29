import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet, TextInput, ActivityIndicator, RefreshControl, TouchableOpacity, Alert } from 'react-native';
import { Text } from '@/components/ui/text';
import { Card } from '@/components/ui/card';
import { useFonts, Cormorant_300Light } from '@expo-google-fonts/cormorant';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/contexts/AuthContext';
import shlokaService, { Shloka } from '@/services/shloka.service';

export default function YourShlokasScreen() {
    const [fontsLoaded] = useFonts({ Cormorant_300Light });
    const { user } = useAuth();
    const [shlokas, setShlokas] = useState<Shloka[]>([]);
    const [filteredShlokas, setFilteredShlokas] = useState<Shloka[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedShloka, setSelectedShloka] = useState<Shloka | null>(null);

    const loadShlokas = async () => {
        if (!user) return;

        try {
            const data = await shlokaService.getAllShlokas(user.uid);
            // Sort by newest first
            const sorted = data.sort((a, b) => b.createdAt - a.createdAt);
            setShlokas(sorted);
            setFilteredShlokas(sorted);
        } catch (error) {
            console.error('Error loading shlokas:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        loadShlokas();
    }, [user]);

    useEffect(() => {
        // Filter shlokas based on search query
        if (searchQuery.trim()) {
            const filtered = shlokas.filter(shloka =>
                shloka.sanskrit.toLowerCase().includes(searchQuery.toLowerCase()) ||
                shloka.transliteration.toLowerCase().includes(searchQuery.toLowerCase()) ||
                shloka.translation.toLowerCase().includes(searchQuery.toLowerCase()) ||
                shloka.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
                shloka.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
            );
            setFilteredShlokas(filtered);
        } else {
            setFilteredShlokas(shlokas);
        }
    }, [searchQuery, shlokas]);

    const handleRefresh = () => {
        setRefreshing(true);
        loadShlokas();
    };

    const handleFavoriteToggle = async (shlokaId: string, e: any) => {
        e.stopPropagation();
        if (!user) return;

        try {
            await shlokaService.toggleFavorite(user.uid, shlokaId);
            // Update local state
            setShlokas(prev => prev.map(s =>
                s.id === shlokaId ? { ...s, isFavorite: !s.isFavorite } : s
            ));
        } catch (error) {
            console.error('Error toggling favorite:', error);
        }
    };

    const handleDelete = async (shlokaId: string) => {
        if (!user) return;

        Alert.alert(
            'Delete Shloka',
            'Are you sure you want to delete this shloka?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await shlokaService.deleteShloka(user.uid, shlokaId);
                            setSelectedShloka(null);
                            loadShlokas();
                            Alert.alert('Success', 'Shloka deleted successfully');
                        } catch (error: any) {
                            Alert.alert('Error', error.message);
                        }
                    },
                },
            ]
        );
    };

    if (!fontsLoaded) return null;

    if (loading) {
        return (
            <SafeAreaView style={styles.container} edges={['top']}>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#8B9A7A" />
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.title}>Your Shlokas</Text>
                <Text style={styles.subtitle}>{shlokas.length} saved</Text>
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search shlokas..."
                    placeholderTextColor="#666666"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>

            {/* Shlokas List */}
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
                        tintColor="#8B9A7A"
                    />
                }
            >
                {filteredShlokas.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyIcon}>📿</Text>
                        <Text style={styles.emptyTitle}>
                            {searchQuery ? 'No shlokas found' : 'No shlokas yet'}
                        </Text>
                        <Text style={styles.emptyText}>
                            {searchQuery
                                ? 'Try a different search term'
                                : 'Tap the + button below to add your first shloka'}
                        </Text>
                    </View>
                ) : (
                    filteredShlokas.map((shloka) => (
                        <Card key={shloka.id} style={styles.cardContainer}>
                            <TouchableOpacity
                                style={styles.cardTouchable}
                                onPress={() => setSelectedShloka(shloka)}
                                activeOpacity={0.7}
                            >
                                {/* Favorite Icon */}
                                <TouchableOpacity
                                    style={styles.favoriteButton}
                                    onPress={(e) => handleFavoriteToggle(shloka.id, e)}
                                    activeOpacity={0.7}
                                >
                                    <Text style={styles.favoriteIcon}>{shloka.isFavorite ? '❤️' : '🤍'}</Text>
                                </TouchableOpacity>

                                {/* Sanskrit Text */}
                                <Text style={styles.sanskrit} numberOfLines={2}>
                                    {shloka.sanskrit}
                                </Text>

                                {/* Source */}
                                <View style={styles.sourceBadge}>
                                    <Text style={styles.sourceText}>{shloka.source}</Text>
                                </View>

                                {/* Tags */}
                                {shloka.tags.length > 0 && (
                                    <View style={styles.tagsContainer}>
                                        {shloka.tags.slice(0, 3).map((tag, index) => (
                                            <View key={index} style={styles.tag}>
                                                <Text style={styles.tagText}>{tag}</Text>
                                            </View>
                                        ))}
                                        {shloka.tags.length > 3 && (
                                            <Text style={styles.moreText}>+{shloka.tags.length - 3}</Text>
                                        )}
                                    </View>
                                )}
                            </TouchableOpacity>
                        </Card>
                    ))
                )}
            </ScrollView>

            {/* Detail Modal */}
            {selectedShloka && (
                <View style={styles.modalOverlay}>
                    <View style={styles.modal}>
                        <ScrollView showsVerticalScrollIndicator={false}>
                            {/* Header */}
                            <View style={styles.modalHeader}>
                                <TouchableOpacity onPress={() => setSelectedShloka(null)}>
                                    <Text style={styles.closeButton}>✕</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={(e: any) => handleFavoriteToggle(selectedShloka.id, e)}>
                                    <Text style={styles.favoriteIcon}>{selectedShloka.isFavorite ? '❤️' : '🤍'}</Text>
                                </TouchableOpacity>
                            </View>

                            {/* Content */}
                            <View style={styles.modalContent}>
                                {/* Sanskrit */}
                                <Text style={styles.modalSanskrit}>{selectedShloka.sanskrit}</Text>

                                {/* Transliteration */}
                                <View style={styles.section}>
                                    <Text style={styles.sectionLabel}>Transliteration</Text>
                                    <Text style={styles.sectionText}>{selectedShloka.transliteration}</Text>
                                </View>

                                {/* Translation */}
                                <View style={styles.section}>
                                    <Text style={styles.sectionLabel}>Translation</Text>
                                    <Text style={styles.sectionText}>{selectedShloka.translation}</Text>
                                </View>

                                {/* Meaning */}
                                {selectedShloka.meaning && (
                                    <View style={styles.section}>
                                        <Text style={styles.sectionLabel}>Meaning</Text>
                                        <Text style={styles.sectionText}>{selectedShloka.meaning}</Text>
                                    </View>
                                )}

                                {/* Source */}
                                <View style={styles.section}>
                                    <Text style={styles.sectionLabel}>Source</Text>
                                    <View style={styles.sourceBadge}>
                                        <Text style={styles.sourceText}>{selectedShloka.source}</Text>
                                    </View>
                                </View>

                                {/* Tags */}
                                {selectedShloka.tags.length > 0 && (
                                    <View style={styles.section}>
                                        <Text style={styles.sectionLabel}>Tags</Text>
                                        <View style={styles.tagsContainer}>
                                            {selectedShloka.tags.map((tag, index) => (
                                                <View key={index} style={styles.tag}>
                                                    <Text style={styles.tagText}>{tag}</Text>
                                                </View>
                                            ))}
                                        </View>
                                    </View>
                                )}
                            </View>

                            {/* Actions */}
                            <View style={styles.modalActions}>
                                <TouchableOpacity
                                    style={styles.deleteButton}
                                    onPress={() => handleDelete(selectedShloka.id)}
                                >
                                    <Text style={styles.deleteButtonText}>Delete</Text>
                                </TouchableOpacity>
                            </View>
                        </ScrollView>
                    </View>
                </View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        padding: 24,
        paddingBottom: 16,
        gap: 4,
    },
    title: {
        fontFamily: 'Cormorant_300Light',
        fontSize: 32,
        color: '#FFFFFF',
    },
    subtitle: {
        fontSize: 14,
        color: '#666666',
    },
    searchContainer: {
        paddingHorizontal: 24,
        paddingBottom: 16,
    },
    searchInput: {
        backgroundColor: '#1A1A1A',
        borderColor: '#2A2A2A',
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        color: '#FFFFFF',
    },
    scrollContent: {
        padding: 24,
        paddingTop: 0,
    },
    emptyState: {
        alignItems: 'center',
        paddingVertical: 60,
        gap: 12,
    },
    emptyIcon: {
        fontSize: 64,
        marginBottom: 8,
    },
    emptyTitle: {
        fontSize: 20,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    emptyText: {
        fontSize: 14,
        color: '#666666',
        textAlign: 'center',
        paddingHorizontal: 40,
    },
    cardContainer: {
        marginBottom: 16,
    },
    cardTouchable: {
        position: 'relative',
        padding: 20,
    },
    favoriteButton: {
        position: 'absolute',
        top: 16,
        right: 16,
        zIndex: 1,
    },
    favoriteIcon: {
        fontSize: 24,
    },
    sanskrit: {
        fontSize: 18,
        color: '#D4AF37',
        fontFamily: 'Cormorant_300Light',
        marginBottom: 12,
        paddingRight: 40,
        lineHeight: 28,
    },
    sourceBadge: {
        alignSelf: 'flex-start',
        backgroundColor: '#8B9A7A',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        marginBottom: 12,
    },
    sourceText: {
        fontSize: 12,
        color: '#000000',
        fontWeight: '600',
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        alignItems: 'center',
    },
    tag: {
        backgroundColor: '#2A2A2A',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    tagText: {
        fontSize: 11,
        color: '#8B9A7A',
    },
    moreText: {
        fontSize: 11,
        color: '#666666',
    },
    modalOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modal: {
        backgroundColor: '#0A0A0A',
        borderRadius: 24,
        width: '100%',
        maxHeight: '90%',
        padding: 24,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    closeButton: {
        fontSize: 28,
        color: '#FFFFFF',
    },
    modalContent: {
        gap: 24,
    },
    modalSanskrit: {
        fontSize: 24,
        color: '#D4AF37',
        fontFamily: 'Cormorant_300Light',
        textAlign: 'center',
        lineHeight: 36,
        marginBottom: 8,
    },
    section: {
        gap: 8,
    },
    sectionLabel: {
        fontSize: 12,
        color: '#8B9A7A',
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    sectionText: {
        fontSize: 16,
        color: '#FFFFFF',
        lineHeight: 24,
    },
    modalActions: {
        marginTop: 24,
        gap: 12,
    },
    deleteButton: {
        backgroundColor: '#1A1A1A',
        borderWidth: 1,
        borderColor: '#D97777',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    deleteButtonText: {
        fontSize: 16,
        color: '#D97777',
        fontWeight: '600',
    },
});
