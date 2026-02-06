import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

const ShadowProperties = ({ userInputs, handleInputChange }) => {
    return (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Shadow Properties</Text>
            
            <View style={styles.inputRow}>
                <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Elevation</Text>
                    <TextInput
                        style={styles.input}
                        value={userInputs.elevation}
                        onChangeText={(value) => handleInputChange('elevation', value)}
                        keyboardType="numeric"
                        placeholder="5"
                    />
                </View>
                
                <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Shadow Opacity</Text>
                    <TextInput
                        style={styles.input}
                        value={userInputs.shadowOpacity}
                        onChangeText={(value) => handleInputChange('shadowOpacity', value)}
                        keyboardType="decimal-pad"
                        placeholder="0.2"
                    />
                </View>
            </View>
            
            <View style={styles.inputRow}>
                <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Offset X</Text>
                    <TextInput
                        style={styles.input}
                        value={userInputs.shadowOffsetX}
                        onChangeText={(value) => handleInputChange('shadowOffsetX', value)}
                        keyboardType="numbers-and-punctuation"
                        placeholder="0"
                    />
                </View>
                
                <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Offset Y</Text>
                    <TextInput
                        style={styles.input}
                        value={userInputs.shadowOffsetY}
                        onChangeText={(value) => handleInputChange('shadowOffsetY', value)}
                        keyboardType="numbers-and-punctuation"
                        placeholder="2"
                    />
                </View>
            </View>
            
            <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Shadow Radius</Text>
                <TextInput
                    style={styles.input}
                    value={userInputs.shadowRadius}
                    onChangeText={(value) => handleInputChange('shadowRadius', value)}
                    keyboardType="numeric"
                    placeholder="4"
                />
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
        marginBottom:5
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

export default ShadowProperties;