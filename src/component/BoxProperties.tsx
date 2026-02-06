import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

const BoxProperties = ({ userInputs, handleInputChange }) => {
    return (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Box Properties</Text>

            <View style={styles.inputRow}>
                <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Width</Text>
                    <TextInput
                        style={styles.input}
                        value={userInputs.width}
                        onChangeText={(value) => handleInputChange('width', value)}
                        keyboardType="numeric"
                        placeholder="150"
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Height</Text>
                    <TextInput
                        style={styles.input}
                        value={userInputs.height}
                        onChangeText={(value) => handleInputChange('height', value)}
                        keyboardType="numeric"
                        placeholder="150"
                    />
                </View>
            </View>

            <View style={styles.inputRow}>
                <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Border Radius</Text>
                    <TextInput
                        style={styles.input}
                        value={userInputs.borderRadius}
                        onChangeText={(value) => handleInputChange('borderRadius', value)}
                        keyboardType="numeric"
                        placeholder="8"
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Border Width</Text>
                    <TextInput
                        style={styles.input}
                        value={userInputs.borderWidth}
                        onChangeText={(value) => handleInputChange('borderWidth', value)}
                        keyboardType="numeric"
                        placeholder="0"
                    />
                </View>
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
        padding: 16,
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
    },
    inputGroup: {
        flex: 1,
    },
    inputRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 16,
    },
    inputLabel: {
        fontSize: 13,
        fontWeight: '500',
        color: '#333333',
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 14,
        color: '#333333',
        backgroundColor: '#FFFFFF',
    },
});

export default BoxProperties;