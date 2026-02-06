import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const ColorSelection = ({ userInputs, openColorPicker }) => {
    return (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Colors</Text>

            <View style={styles.colorSelectionGroup}>
                <Text style={styles.inputLabel}>Background Color</Text>
                <TouchableOpacity
                    style={styles.colorSelectionButton}
                    onPress={() => openColorPicker('background')}
                >
                    <View style={[styles.colorPreview, { backgroundColor: userInputs.backgroundColor }]} />
                    <Text style={styles.colorValue}>{userInputs.backgroundColor}</Text>
                    <Text style={styles.paletteIcon}>▼</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.colorSelectionGroup}>
                <Text style={styles.inputLabel}>Shadow Color</Text>
                <TouchableOpacity
                    style={styles.colorSelectionButton}
                    onPress={() => openColorPicker('shadow')}
                >
                    <View style={[styles.colorPreview, { backgroundColor: userInputs.shadowColor }]} />
                    <Text style={styles.colorValue}>{userInputs.shadowColor}</Text>
                    <Text style={styles.paletteIcon}>▼</Text>
                </TouchableOpacity>
            </View>

            {parseInt(userInputs.borderWidth) > 0 && (
                <View style={styles.colorSelectionGroup}>
                    <Text style={styles.inputLabel}>Border Color</Text>
                    <TouchableOpacity
                        style={styles.colorSelectionButton}
                        onPress={() => openColorPicker('border')}
                    >
                        <View style={[styles.colorPreview, { backgroundColor: userInputs.borderColor }]} />
                        <Text style={styles.colorValue}>{userInputs.borderColor}</Text>
                        <Text style={styles.paletteIcon}>▼</Text>
                    </TouchableOpacity>
                </View>
            )}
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
    colorSelectionGroup: {
        marginBottom: 16,
    },
    colorSelectionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        padding: 10,
        backgroundColor: '#FFFFFF',
    },
    colorPreview: {
        width: 30,
        height: 30,
        borderRadius: 6,
        marginRight: 12,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    colorValue: {
        flex: 1,
        fontSize: 14,
        color: '#333333',
    },
    paletteIcon: {
        fontSize: 20,
    },
    inputLabel: {
        fontSize: 13,
        fontWeight: '500',
        color: '#333333',
        marginBottom: 5,
    },
});

export default ColorSelection;