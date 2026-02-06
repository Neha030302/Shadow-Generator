import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    Alert,
    Modal,
} from 'react-native';

const ColorPickerModal = ({
    visible,
    onClose,
    pickerType,
    userInputs,
    colorHistory,
    colorPalettes,
    applyColorFromPalette,
}) => {
    const [customHexInput, setCustomHexInput] = useState('');

    const applyCustomHex = (hex) => {
        if (/^#[0-9A-F]{6}$/i.test(hex)) {
            applyColorFromPalette(hex.toUpperCase());
            setCustomHexInput('');
        } else {
            Alert.alert('Invalid Color', 'Please enter a valid HEX color (e.g., #4A90E2)');
        }
    };

    const getCurrentColor = () => {
        return pickerType === 'background' ? userInputs.backgroundColor :
            pickerType === 'shadow' ? userInputs.shadowColor :
                userInputs.borderColor;
    };

    const getColorTypeText = () => {
        return pickerType === 'background' ? 'Background Color' :
            pickerType === 'shadow' ? 'Shadow Color' :
                'Border Color';
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>
                            Choose {pickerType === 'background' ? 'Background' :
                                pickerType === 'shadow' ? 'Shadow' : 'Border'} Color
                        </Text>
                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={onClose}
                        >
                            <Text style={styles.closeButtonText}>✕</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.currentColorSection}>
                        <View style={styles.colorPreviewContainer}>
                            <View
                                style={[
                                    styles.largeColorPreview,
                                    { backgroundColor: getCurrentColor() }
                                ]}
                            />
                            <View style={styles.colorInfo}>
                                <Text style={styles.colorHexLabel}>
                                    {getCurrentColor()}
                                </Text>
                                <Text style={styles.colorType}>
                                    {getColorTypeText()}
                                </Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.customHexSection}>
                        <Text style={styles.sectionTitle}>Custom HEX Color</Text>
                        <View style={styles.hexInputContainer}>
                            <TextInput
                                style={styles.hexInput}
                                value={customHexInput}
                                onChangeText={setCustomHexInput}
                                placeholder="#FFFFFF"
                                maxLength={7}
                                autoCapitalize="characters"
                            />
                            <TouchableOpacity
                                style={[
                                    styles.applyButton,
                                    { backgroundColor: /^#[0-9A-F]{6}$/i.test(customHexInput) ? '#4A90E2' : '#CCCCCC' }
                                ]}
                                onPress={() => applyCustomHex(customHexInput)}
                                disabled={!/^#[0-9A-F]{6}$/i.test(customHexInput)}
                            >
                                <Text style={styles.applyButtonText}>Apply</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {colorHistory.length > 0 && (
                        <View style={styles.colorSection}>
                            <Text style={styles.sectionTitle}>Recent Colors</Text>
                            <View style={styles.colorGrid}>
                                {colorHistory.map((color, index) => (
                                    <TouchableOpacity
                                        key={`recent-${index}`}
                                        style={[styles.colorCircle, { backgroundColor: color }]}
                                        onPress={() => applyColorFromPalette(color)}
                                    />
                                ))}
                            </View>
                        </View>
                    )}

                    <ScrollView style={styles.paletteScroll} showsVerticalScrollIndicator={false}>
                        {Object.entries(colorPalettes).map(([paletteName, colors]) => (
                            <View key={paletteName} style={styles.colorSection}>
                                <Text style={styles.sectionTitle}>
                                    {paletteName.charAt(0).toUpperCase() + paletteName.slice(1)} Colors
                                </Text>
                                <View style={styles.colorGrid}>
                                    {colors.map((color, index) => (
                                        <TouchableOpacity
                                            key={`${paletteName}-${index}`}
                                            style={[styles.colorCircle, { backgroundColor: color }]}
                                            onPress={() => applyColorFromPalette(color)}
                                        />
                                    ))}
                                </View>
                            </View>
                        ))}
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        maxHeight: '90%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 5,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333333',
        flex: 1,
    },
    closeButton: {
        padding: 4,
    },
    closeButtonText: {
        fontSize: 24,
        color: '#666666',
    },
    currentColorSection: {
        marginBottom: 20,
    },
    colorPreviewContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8F9FA',
        borderRadius: 12,
        padding: 16,
    },
    largeColorPreview: {
        width: 60,
        height: 60,
        borderRadius: 12,
        marginRight: 16,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    colorInfo: {
        flex: 1,
    },
    colorHexLabel: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333333',
        marginBottom: 4,
    },
    colorType: {
        fontSize: 12,
        color: '#666666',
    },
    quickActionsRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 20,
    },
    randomColorButton: {
        flex: 1,
        paddingVertical: 12,
        backgroundColor: '#F0F7FF',
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#4A90E2',
    },
    randomColorButtonText: {
        color: '#4A90E2',
        fontSize: 16,
        fontWeight: '600',
    },
    copyColorButton: {
        flex: 1,
        paddingVertical: 12,
        backgroundColor: '#4A90E2',
        borderRadius: 8,
        alignItems: 'center',
    },
    copyColorButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    customHexSection: {
        marginBottom: 20,
    },
    hexInputContainer: {
        flexDirection: 'row',
        gap: 12,
    },
    hexInput: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#eeeeeeff',
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        color: '#333333',
        backgroundColor: '#FFFFFF',
    },
    applyButton: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,
        justifyContent: 'center',
    },
    applyButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    colorSection: {
        marginBottom: 20,
    },
    colorGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    colorCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        borderWidth: 2,
        borderColor: '#F5F5F5',
    },
    paletteScroll: {
        maxHeight: 400,
    },
     sectionTitle: {
        fontSize: 13,
        fontWeight: '500',
        color: '#333333',
        marginBottom:5
    },
});

export default ColorPickerModal;