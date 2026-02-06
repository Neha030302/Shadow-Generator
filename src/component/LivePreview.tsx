import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const LivePreview = ({ userInputs, generateShadowStyle }) => {
    return (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Live Preview</Text>
            <View style={styles.previewContainer}>
                <View
                    style={[
                        styles.previewBox,
                        {
                            width: parseInt(userInputs.width) || 150,
                            height: parseInt(userInputs.height) || 100,
                            borderRadius: parseInt(userInputs.borderRadius) || 0,
                            backgroundColor: userInputs.backgroundColor,
                            ...generateShadowStyle(),
                        },
                    ]}
                >
                    <Text style={styles.previewText}>Preview</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    section: {
        backgroundColor: '#FFFFFF',
        marginHorizontal: 16,
        marginVertical: 8,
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
        marginBottom: 5,
    },
    previewContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 130,
        backgroundColor: '#F8F9FA',
        borderRadius: 12,
    },
    previewBox: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    previewText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },

});

export default LivePreview;