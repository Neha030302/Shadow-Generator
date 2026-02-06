import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

const ActionButtons = ({ resetAll }) => {
    return (
        <View style={styles.actionsSection}>
            <TouchableOpacity style={styles.resetButton} onPress={resetAll}>
                <Text style={styles.resetButtonText}>Reset All</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    actionsSection: {
        flexDirection: 'row',
        gap: 12,
        margin: 16,
        marginTop: 8,
        marginBottom: 24,
    },
    resetButton: {
        flex: 1,
        paddingVertical: 14,
        backgroundColor: '#e4e3e3ff',
        borderRadius: 8,
        alignItems: 'center',
    },
    resetButtonText: {
        color: '#666666',
        fontSize: 14,
        fontWeight: '600',
    },
    viewCodeButton: {
        flex: 1,
        paddingVertical: 14,
        backgroundColor: '#50E3C2',
        borderRadius: 8,
        alignItems: 'center',
    },
    viewCodeButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
});

export default ActionButtons;