import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const ShadowTypeSelector = ({ userInputs, handleInputChange }) => {
    return (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Shadow Type</Text>
            <View style={styles.shadowTypeButtons}>
                <TouchableOpacity
                    style={[
                        styles.shadowTypeButton,
                        userInputs.shadowType === 'normal' && styles.shadowTypeButtonActive
                    ]}
                    onPress={() => handleInputChange('shadowType', 'normal')}
                >
                    <Text style={[
                        styles.shadowTypeButtonText,
                        userInputs.shadowType === 'normal' && styles.shadowTypeButtonTextActive
                    ]}>
                        Normal Shadow
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[
                        styles.shadowTypeButton,
                        userInputs.shadowType === 'box' && styles.shadowTypeButtonActive
                    ]}
                    onPress={() => handleInputChange('shadowType', 'box')}
                >
                    <Text style={[
                        styles.shadowTypeButtonText,
                        userInputs.shadowType === 'box' && styles.shadowTypeButtonTextActive
                    ]}>
                        Box Shadow
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    section: {
        backgroundColor: '#FFFFFF',
        marginHorizontal: 16,
        marginBottom: 8,
        borderRadius: 12,
        padding: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 1,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333333',
        marginBottom: 5
    },
    shadowTypeButtons: {
        flexDirection: 'row',
        gap: 12,
    },
    shadowTypeButton: {
        flex: 1,
        paddingVertical: 10,
        backgroundColor: '#F8F9FA',
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'transparent',
    },
    shadowTypeButtonActive: {
        backgroundColor: '#E3F2FD',
        borderColor: '#4A90E2',
    },
    shadowTypeButtonText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333333',
    },
    shadowTypeButtonTextActive: {
        color: '#4A90E2',
    },
    shadowTypeButtonSubtext: {
        fontSize: 11,
        color: '#666666',
    },
});

export default ShadowTypeSelector;