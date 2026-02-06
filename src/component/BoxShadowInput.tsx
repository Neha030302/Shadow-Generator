import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

const BoxShadowInput = ({ userInputs, handleInputChange }) => {
    return (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Box Shadow CSS</Text>
            <TextInput
                style={[styles.input, styles.multilineInput]}
                value={userInputs.boxShadow}
                onChangeText={(value) => handleInputChange('boxShadow', value)}
                placeholder="5px 5px 10px 0px rgba(0, 0, 0, 0.3)"
                multiline
                numberOfLines={3}
            />
          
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
    multilineInput: {
        minHeight: 80,
        textAlignVertical: 'top',
    },
    helperText: {
        fontSize: 12,
        color: '#666666',
        marginTop: 8,
        fontStyle: 'italic',
    },
});

export default BoxShadowInput;