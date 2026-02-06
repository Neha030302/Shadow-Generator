import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    ScrollView,
    SafeAreaView,
    StatusBar,
} from 'react-native';

import {
    ColorPickerModal,
    LivePreview,
    ShadowTypeSelector,
    BoxProperties,
    ColorSelection,
    ShadowProperties,
    GeneratedCode,
    ActionButtons,
    BoxShadowInput
} from './component';

import { colorPalettes } from './utils/colorPalettes';


const ShadowGenerator = () => {
    const [userInputs, setUserInputs] = useState({
        width: '150',
        height: '100',
        borderRadius: '8',
        backgroundColor: '#4A90E2',
        elevation: '2',
        shadowOpacity: '0.2',
        shadowRadius: '4',
        shadowOffsetX: '0',
        shadowOffsetY: '2',
        shadowColor: '#000000',
        borderWidth: '0',
        borderColor: '#4A90E2',
        shadowType: 'normal',
        boxShadow: '5px 5px 10px 0px rgba(0, 0, 0, 0.3)',
    });

    const [showColorPicker, setShowColorPicker] = useState(false);
    const [pickerType, setPickerType] = useState('background');
    const [colorHistory, setColorHistory] = useState([]);
    const [showCode, setShowCode] = useState(false);

    useEffect(() => {
        if (colorHistory.length > 12) {
            setColorHistory(prev => prev.slice(1));
        }
    }, [colorHistory]);

    const handleInputChange = (field, value) => {
        setUserInputs(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const openColorPicker = (type) => {
        setPickerType(type);
        setShowColorPicker(true);
    };

    const applyColorFromPalette = (color) => {
        const field = pickerType === 'background' ? 'backgroundColor' :
            pickerType === 'shadow' ? 'shadowColor' :
                'borderColor';

        handleInputChange(field, color);

        if (!colorHistory.includes(color)) {
            setColorHistory(prev => [...prev, color]);
        }

        setShowColorPicker(false);
    };

    const generateShadowStyle = () => {
        const style = {};
        const inputs = userInputs;

        if (inputs.shadowType === 'normal') {
            style.elevation = parseInt(inputs.elevation) || 0;
            style.shadowColor = inputs.shadowColor;
            style.shadowOffset = {
                width: parseInt(inputs.shadowOffsetX) || 0,
                height: parseInt(inputs.shadowOffsetY) || 0
            };
            style.shadowOpacity = parseFloat(inputs.shadowOpacity) || 0;
            style.shadowRadius = parseFloat(inputs.shadowRadius) || 0;
        } else if (inputs.shadowType === 'box') {
            style.boxShadow = inputs.boxShadow;
        }

        if (parseInt(inputs.borderWidth) > 0) {
            style.borderWidth = parseInt(inputs.borderWidth) || 0;
            style.borderColor = inputs.borderColor;
        }

        return style;
    };

    const resetAll = () => {
        setUserInputs({
            width: '150',
            height: '100',
            borderRadius: '8',
            backgroundColor: '#4A90E2',
            elevation: '5',
            shadowOpacity: '0.2',
            shadowRadius: '4',
            shadowOffsetX: '0',
            shadowOffsetY: '2',
            shadowColor: '#000000',
            borderWidth: '0',
            borderColor: '#4A90E2',
            shadowType: 'normal',
            boxShadow: '5px 5px 10px 0px rgba(0, 0, 0, 0.3)',
        });
        setColorHistory([]);
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />

            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
            >
                <LivePreview
                    userInputs={userInputs}
                    generateShadowStyle={generateShadowStyle}
                />

                <ShadowTypeSelector
                    userInputs={userInputs}
                    handleInputChange={handleInputChange}
                />

                {userInputs.shadowType === 'box' && (
                    <BoxShadowInput
                        userInputs={userInputs}
                        handleInputChange={handleInputChange}
                    />
                )}

                <BoxProperties
                    userInputs={userInputs}
                    handleInputChange={handleInputChange}
                />

                <ColorSelection
                    userInputs={userInputs}
                    openColorPicker={openColorPicker}
                />

                {userInputs.shadowType === 'normal' && (
                    <ShadowProperties
                        userInputs={userInputs}
                        handleInputChange={handleInputChange}
                    />
                )}

                <GeneratedCode
                    userInputs={userInputs}
                    showCode={showCode}
                    setShowCode={setShowCode}
                />

                <ActionButtons
                    resetAll={resetAll}
                />


            </ScrollView>

            <ColorPickerModal
                visible={showColorPicker}
                onClose={() => setShowColorPicker(false)}
                pickerType={pickerType}
                userInputs={userInputs}
                colorHistory={colorHistory}
                colorPalettes={colorPalettes}
                applyColorFromPalette={applyColorFromPalette}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    scrollView: {
        flex: 1,
    },
    footer: {
        alignItems: 'center',
        paddingVertical: 20,
        paddingHorizontal: 16,
    },
    footerText: {
        fontSize: 12,
        color: '#999999',
        textAlign: 'center',
    },
});

export default ShadowGenerator;