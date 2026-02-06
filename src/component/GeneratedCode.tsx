import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Clipboard, Alert } from 'react-native';

const GeneratedCode = ({ userInputs, showCode, setShowCode }) => {
    const generateCode = () => {
        const inputs = userInputs;
        const width = parseInt(inputs.width) || 150;
        const height = parseInt(inputs.height) || 100;
        const borderRadius = parseInt(inputs.borderRadius) || 0;
        const borderWidth = parseInt(inputs.borderWidth) || 0;

        if (inputs.shadowType === 'box') {
            return `<View style={{
  backgroundColor: '${inputs.backgroundColor}',
  borderRadius: ${borderRadius},
  width: ${width},
  height: ${height},
  boxShadow: '${inputs.boxShadow}',
  ${borderWidth > 0 ? `borderWidth: ${borderWidth},\n  borderColor: '${inputs.borderColor}',` : ''}
}}>
  {/* Your content */}
</View>`;
        } else {
            return `<View style={{
  elevation: ${inputs.elevation},
  shadowColor: '${inputs.shadowColor}',
  shadowOffset: {
    width: ${inputs.shadowOffsetX},
    height: ${inputs.shadowOffsetY},
  },
  shadowOpacity: ${inputs.shadowOpacity},
  shadowRadius: ${inputs.shadowRadius},
  backgroundColor: '${inputs.backgroundColor}',
  borderRadius: ${borderRadius},
  width: ${width},
  height: ${height},
  ${borderWidth > 0 ? `borderWidth: ${borderWidth},\n  borderColor: '${inputs.borderColor}',` : ''}
}}>
  {/* Your content */}
</View>`;
        }
    };

    const copyCode = async () => {
        try {
            await Clipboard.setString(generateCode());
            Alert.alert('Success', 'Code copied to clipboard!');
        } catch (error) {
            Alert.alert('Error', 'Failed to copy code');
        }
    };

    return (
        <View style={styles.section}>
            <TouchableOpacity
                style={styles.codeHeader}
                onPress={() => setShowCode(!showCode)}
            >
                <Text style={styles.sectionTitle}>Generated Code</Text>
                <Text style={styles.codeToggle}>
                    {showCode ? 'Hide' : 'Show'}
                </Text>
            </TouchableOpacity>

            {showCode && (
                <>
                    <View style={styles.codeContainer}>
                        <ScrollView style={styles.codeScrollView}>
                            <Text style={styles.codeText}>{generateCode()}</Text>
                        </ScrollView>
                    </View>

                    <View style={styles.codeActions}>
                        <TouchableOpacity style={styles.copyCodeButton} onPress={copyCode}>
                            <Text style={styles.copyCodeButtonText}>Copy Code</Text>
                        </TouchableOpacity>
                    </View>
                </>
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
    },
    codeHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    codeToggle: {
        fontSize: 14,
        color: '#4A90E2',
        fontWeight: '600',
    },
    codeContainer: {
        backgroundColor: '#2D3436',
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
        marginTop: 10
    },
    codeScrollView: {
        maxHeight: 200,
    },
    codeText: {
        color: '#DFE6E9',
        fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
        fontSize: 12,
        lineHeight: 18,
    },
    codeActions: {
        flexDirection: 'row',
    },
    copyCodeButton: {
        flex: 1,
        paddingVertical: 12,
        backgroundColor: '#4A90E2',
        borderRadius: 8,
        alignItems: 'center',
    },
    copyCodeButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
});

export default GeneratedCode;