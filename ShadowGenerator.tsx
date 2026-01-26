import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Clipboard,
  Alert,
  Platform,
} from 'react-native';

const ShadowGenerator = () => {
  // Android-specific shadow properties
  const [elevation, setElevation] = useState(5);
  const [shadowColor, setShadowColor] = useState('#000000');
  const [backgroundColor, setBackgroundColor] = useState('#FFFFFF');
  
  // Box properties
  const [boxWidth, setBoxWidth] = useState(200);
  const [boxHeight, setBoxHeight] = useState(150);
  const [boxColor, setBoxColor] = useState('#4A90E2');
  const [borderRadius, setBorderRadius] = useState(10);
  
  // Material Design elevation presets
  const androidPresets = [
    { 
      name: 'None', 
      elevation: 0,
      description: 'No elevation'
    },
    { 
      name: 'Low', 
      elevation: 2,
      description: 'Cards, buttons'
    },
    { 
      name: 'Medium', 
      elevation: 6,
      description: 'Floating buttons, cards'
    },
    { 
      name: 'High', 
      elevation: 12,
      description: 'Dialogs, menus'
    },
    { 
      name: 'Maximum', 
      elevation: 24,
      description: 'Navigation drawer'
    },
    { 
      name: 'Custom', 
      elevation: elevation,
      description: 'Custom elevation'
    },
  ];

  // Material elevation levels with descriptions
  const materialElevations = [
    { level: 0, name: 'None', usage: 'Surfaces at same level' },
    { level: 1, name: 'Resting', usage: 'Cards, buttons' },
    { level: 2, name: 'Hover', usage: 'Floating action button (resting)' },
    { level: 3, name: 'Focused', usage: 'Raised buttons (pressed)' },
    { level: 4, name: 'Selected', usage: 'Sub menu of level 3' },
    { level: 6, name: 'Menu', usage: 'Dropdown menus' },
    { level: 8, name: 'Dialog', usage: 'Dialogs, cards' },
    { level: 12, name: 'Modal', usage: 'Modal bottom sheets' },
    { level: 16, name: 'Navigation', usage: 'Navigation drawer' },
    { level: 24, name: 'Maximum', usage: 'Maximum elevation' },
  ];

  // Apply preset
  const applyPreset = (preset) => {
    if (preset.name !== 'Custom') {
      setElevation(preset.elevation);
    }
  };

  // Numeric input handler
  const handleNumberInput = (value, setter, min = 0, max = 50) => {
    const num = parseInt(value);
    if (!isNaN(num) && num >= min && num <= max) {
      setter(num);
    }
  };

  // Color input handler
  const handleColorInput = (value, setter) => {
    // Simple hex color validation
    if (/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(value)) {
      setter(value);
    }
  };

  // Generate Android-specific code
  const generateCode = () => {
    return `// Android Shadow/Elevation
const styles = StyleSheet.create({
  container: {
    elevation: ${elevation},
    backgroundColor: '${backgroundColor}',
    shadowColor: '${shadowColor}',
    width: ${boxWidth},
    height: ${boxHeight},
    backgroundColor: '${boxColor}',
    borderRadius: ${borderRadius},
  }
});

// Material Design elevation: Level ${elevation}
// ${materialElevations.find(e => e.level === elevation)?.usage || 'Custom elevation'}`;
  };

  // Copy to clipboard
  const copyToClipboard = async () => {
    try {
      await Clipboard.setString(generateCode());
      Alert.alert('Success', 'Android shadow code copied to clipboard!');
    } catch (error) {
      Alert.alert('Error', 'Failed to copy code');
    }
  };

  // Custom slider component for Android
  const AndroidSlider = ({ value, min, max, step, onValueChange, label }) => {
    const percentage = ((value - min) / (max - min)) * 100;
    
    return (
      <View style={styles.sliderGroup}>
        <View style={styles.sliderHeader}>
          <Text style={styles.sliderLabel}>{label}</Text>
          <Text style={styles.sliderValue}>{value} dp</Text>
        </View>
        <View style={styles.sliderContainer}>
          <TouchableOpacity
            style={styles.sliderButton}
            onPress={() => onValueChange(Math.max(min, value - step))}
          >
            <Text style={styles.sliderButtonText}>-</Text>
          </TouchableOpacity>
          <View style={styles.sliderTrack}>
            <View 
              style={[
                styles.sliderFill,
                { 
                  width: `${percentage}%`,
                  backgroundColor: '#6200EE' // Material Design purple
                }
              ]} 
            />
            {/* Material Design elevation indicators */}
            {materialElevations.map((level, index) => (
              <View 
                key={index}
                style={[
                  styles.elevationMarker,
                  { 
                    left: `${((level.level - min) / (max - min)) * 100}%`,
                    opacity: level.level <= value ? 1 : 0.3
                  }
                ]}
              >
                <Text style={styles.markerText}>{level.level}</Text>
              </View>
            ))}
          </View>
          <TouchableOpacity
            style={styles.sliderButton}
            onPress={() => onValueChange(Math.min(max, value + step))}
          >
            <Text style={styles.sliderButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  // Get current elevation info
  const currentElevationInfo = materialElevations.find(e => e.level === elevation) || 
    { level: elevation, name: 'Custom', usage: 'Custom elevation level' };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Android Header */}
      <View style={styles.androidHeader}>
        <View style={styles.platformBadge}>
          <Text style={styles.platformText}>🤖 ANDROID ONLY</Text>
        </View>
        <Text style={styles.title}>Material Design Elevation Generator</Text>
        <Text style={styles.subtitle}>Generate perfect shadows for Android devices</Text>
      </View>

      {/* Current Elevation Display */}
      <View style={styles.elevationDisplay}>
        <View style={styles.elevationInfo}>
          <Text style={styles.elevationLevel}>Level {currentElevationInfo.level}</Text>
          <Text style={styles.elevationName}>{currentElevationInfo.name}</Text>
          <Text style={styles.elevationUsage}>{currentElevationInfo.usage}</Text>
        </View>
        <View style={styles.androidVersion}>
          <Text style={styles.androidVersionText}>API Level: 21+</Text>
          <Text style={styles.androidVersionText}>Material Design</Text>
        </View>
      </View>

      {/* Live Preview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Material Preview</Text>
        <Text style={styles.sectionSubtitle}>Real-time elevation preview</Text>
        <View style={styles.previewContainer}>
          <View
            style={[
              styles.androidBox,
              {
                width: boxWidth,
                height: boxHeight,
                borderRadius,
                backgroundColor: boxColor,
                elevation,
                shadowColor,
              },
            ]}
          >
            <View style={styles.boxContent}>
              <Text style={styles.boxTitle}>Material Card</Text>
              <Text style={styles.boxElevation}>Elevation: {elevation} dp</Text>
              <View style={styles.boxShadowIndicator}>
                <View style={[styles.shadowIntensity, { opacity: Math.min(elevation / 24, 1) }]} />
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Material Design Presets */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Material Elevation Presets</Text>
        <Text style={styles.sectionSubtitle}>Common elevation levels in Material Design</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.presetScroll}>
          {androidPresets.map((preset, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.materialPreset,
                preset.name === 'Custom' && styles.customPreset,
                elevation === preset.elevation && styles.activePreset
              ]}
              onPress={() => applyPreset(preset)}
            >
              <View style={styles.presetElevation}>
                <Text style={styles.presetValue}>{preset.elevation}</Text>
                <Text style={styles.presetUnit}>dp</Text>
              </View>
              <Text style={styles.presetName}>{preset.name}</Text>
              <Text style={styles.presetDescription}>{preset.description}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Elevation Controls */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Elevation Controls</Text>
        <Text style={styles.sectionSubtitle}>Adjust elevation (0-24 dp recommended)</Text>
        
        <AndroidSlider
          label="Elevation Level"
          value={elevation}
          min={0}
          max={24}
          step={1}
          onValueChange={setElevation}
        />

        <View style={styles.elevationGuide}>
          <Text style={styles.guideTitle}>Material Design Guidelines:</Text>
          <View style={styles.guideItem}>
            <Text style={styles.guideLevel}>0-2 dp:</Text>
            <Text style={styles.guideText}>Flat surfaces, resting state</Text>
          </View>
          <View style={styles.guideItem}>
            <Text style={styles.guideLevel}>3-6 dp:</Text>
            <Text style={styles.guideText}>Raised surfaces, menus</Text>
          </View>
          <View style={styles.guideItem}>
            <Text style={styles.guideLevel}>8-12 dp:</Text>
            <Text style={styles.guideText}>Dialogs, modal sheets</Text>
          </View>
          <View style={styles.guideItem}>
            <Text style={styles.guideLevel}>16-24 dp:</Text>
            <Text style={styles.guideText}>Navigation, maximum elevation</Text>
          </View>
        </View>
      </View>

      {/* Color Controls */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Color Properties</Text>
        
        <View style={styles.colorGrid}>
          <View style={styles.colorControl}>
            <Text style={styles.colorLabel}>Surface Color</Text>
            <View style={styles.colorInputRow}>
              <TextInput
                style={styles.colorInput}
                value={boxColor}
                onChangeText={(text) => handleColorInput(text, setBoxColor)}
                placeholder="#4A90E2"
              />
              <View style={[styles.colorPreview, { backgroundColor: boxColor }]} />
            </View>
          </View>

          <View style={styles.colorControl}>
            <Text style={styles.colorLabel}>Background Color</Text>
            <View style={styles.colorInputRow}>
              <TextInput
                style={styles.colorInput}
                value={backgroundColor}
                onChangeText={(text) => handleColorInput(text, setBackgroundColor)}
                placeholder="#FFFFFF"
              />
              <View style={[styles.colorPreview, { backgroundColor: backgroundColor }]} />
            </View>
          </View>

          <View style={styles.colorControl}>
            <Text style={styles.colorLabel}>Shadow Color</Text>
            <View style={styles.colorInputRow}>
              <TextInput
                style={styles.colorInput}
                value={shadowColor}
                onChangeText={(text) => handleColorInput(text, setShadowColor)}
                placeholder="#000000"
              />
              <View style={[styles.colorPreview, { backgroundColor: shadowColor }]} />
            </View>
          </View>
        </View>
      </View>

      {/* Box Properties */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Box Properties</Text>
        
        <View style={styles.dimensionControls}>
          <View style={styles.dimensionControl}>
            <Text style={styles.dimensionLabel}>Width: {boxWidth}px</Text>
            <View style={styles.dimensionButtons}>
              <TouchableOpacity
                style={styles.dimensionButton}
                onPress={() => handleNumberInput(boxWidth - 10, setBoxWidth, 50, 400)}
              >
                <Text style={styles.dimensionButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.dimensionValue}>{boxWidth}</Text>
              <TouchableOpacity
                style={styles.dimensionButton}
                onPress={() => handleNumberInput(boxWidth + 10, setBoxWidth, 50, 400)}
              >
                <Text style={styles.dimensionButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.dimensionControl}>
            <Text style={styles.dimensionLabel}>Height: {boxHeight}px</Text>
            <View style={styles.dimensionButtons}>
              <TouchableOpacity
                style={styles.dimensionButton}
                onPress={() => handleNumberInput(boxHeight - 10, setBoxHeight, 50, 400)}
              >
                <Text style={styles.dimensionButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.dimensionValue}>{boxHeight}</Text>
              <TouchableOpacity
                style={styles.dimensionButton}
                onPress={() => handleNumberInput(boxHeight + 10, setBoxHeight, 50, 400)}
              >
                <Text style={styles.dimensionButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.dimensionControl}>
            <Text style={styles.dimensionLabel}>Border Radius: {borderRadius}px</Text>
            <View style={styles.dimensionButtons}>
              <TouchableOpacity
                style={styles.dimensionButton}
                onPress={() => handleNumberInput(borderRadius - 2, setBorderRadius, 0, 50)}
              >
                <Text style={styles.dimensionButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.dimensionValue}>{borderRadius}</Text>
              <TouchableOpacity
                style={styles.dimensionButton}
                onPress={() => handleNumberInput(borderRadius + 2, setBorderRadius, 0, 50)}
              >
                <Text style={styles.dimensionButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* Generated Code */}
      <View style={styles.section}>
        <View style={styles.codeHeader}>
          <Text style={styles.sectionTitle}>Generated Android Code</Text>
          <TouchableOpacity 
            style={styles.copyButton}
            onPress={copyToClipboard}
          >
            <Text style={styles.copyButtonText}>📋 Copy</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.codeBox}>
          <ScrollView style={styles.codeScroll}>
            <Text style={styles.codeText}>{generateCode()}</Text>
          </ScrollView>
        </View>
        
        <View style={styles.androidInfo}>
          <Text style={styles.infoTitle}>💡 Android Elevation Notes:</Text>
          <Text style={styles.infoText}>• Elevation works on Android 5.0+ (API 21+)</Text>
          <Text style={styles.infoText}>• Uses Material Design elevation system</Text>
          <Text style={styles.infoText}>• Shadow is automatically calculated by system</Text>
          <Text style={styles.infoText}>• Higher elevation = larger, softer shadow</Text>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Material Design Elevation Generator</Text>
        <Text style={styles.footerSubtext}>Optimized for Android development</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA', // Material Design background
  },
  androidHeader: {
    backgroundColor: '#6200EE', // Material Design purple
    padding: 20,
    paddingTop: 40,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 20,
  },
  platformBadge: {
    backgroundColor: '#3700B3',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 10,
  },
  platformText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#BB86FC',
    opacity: 0.9,
  },
  elevationDisplay: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  elevationInfo: {
    flex: 1,
  },
  elevationLevel: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6200EE',
    marginBottom: 2,
  },
  elevationName: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '600',
    marginBottom: 5,
  },
  elevationUsage: {
    fontSize: 12,
    color: '#666666',
  },
  androidVersion: {
    alignItems: 'flex-end',
  },
  androidVersionText: {
    fontSize: 11,
    color: '#666666',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    marginBottom: 3,
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 15,
  },
  previewContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 20,
  },
  androidBox: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  boxContent: {
    alignItems: 'center',
  },
  boxTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  boxElevation: {
    fontSize: 14,
    color: '#6200EE',
    marginBottom: 12,
    fontWeight: '600',
  },
  boxShadowIndicator: {
    width: 100,
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    overflow: 'hidden',
  },
  shadowIntensity: {
    width: '100%',
    height: '100%',
    backgroundColor: '#000000',
  },
  presetScroll: {
    flexDirection: 'row',
  },
  materialPreset: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 12,
    marginRight: 10,
    minWidth: 100,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  customPreset: {
    backgroundColor: '#E8F5E9',
  },
  activePreset: {
    borderColor: '#6200EE',
    backgroundColor: '#F3E5F5',
  },
  presetElevation: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 5,
  },
  presetValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6200EE',
  },
  presetUnit: {
    fontSize: 12,
    color: '#666666',
    marginLeft: 2,
  },
  presetName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 3,
  },
  presetDescription: {
    fontSize: 10,
    color: '#666666',
    textAlign: 'center',
  },
  sliderGroup: {
    marginBottom: 20,
  },
  sliderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sliderLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
  },
  sliderValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6200EE',
  },
  sliderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sliderButton: {
    width: 40,
    height: 40,
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  sliderButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6200EE',
  },
  sliderTrack: {
    flex: 1,
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginHorizontal: 10,
    position: 'relative',
    overflow: 'visible',
  },
  sliderFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    borderRadius: 4,
  },
  elevationMarker: {
    position: 'absolute',
    top: -15,
    width: 24,
    height: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    transform: [{ translateX: -12 }],
  },
  markerText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#6200EE',
  },
  elevationGuide: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  guideTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 10,
  },
  guideItem: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  guideLevel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6200EE',
    width: 60,
  },
  guideText: {
    fontSize: 12,
    color: '#666666',
    flex: 1,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  colorControl: {
    width: '48%',
    marginBottom: 15,
  },
  colorLabel: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 5,
  },
  colorInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  colorInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginRight: 10,
    fontSize: 12,
  },
  colorPreview: {
    width: 30,
    height: 30,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  dimensionControls: {
    marginTop: 10,
  },
  dimensionControl: {
    marginBottom: 15,
  },
  dimensionLabel: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 8,
  },
  dimensionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 5,
  },
  dimensionButton: {
    width: 36,
    height: 36,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 1,
  },
  dimensionButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6200EE',
  },
  dimensionValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    flex: 1,
    textAlign: 'center',
  },
  codeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  copyButton: {
    backgroundColor: '#6200EE',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
  },
  copyButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  codeBox: {
    backgroundColor: '#263238',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    minHeight: 150,
  },
  codeScroll: {
    maxHeight: 200,
  },
  codeText: {
    color: '#ECEFF1',
    fontFamily: 'monospace',
    fontSize: 12,
    lineHeight: 18,
  },
  androidInfo: {
    backgroundColor: '#E8F5E9',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 12,
    color: '#388E3C',
    marginBottom: 4,
    lineHeight: 16,
  },
  footer: {
    backgroundColor: '#F5F5F5',
    padding: 20,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    marginTop: 10,
  },
  footerText: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 5,
  },
  footerSubtext: {
    fontSize: 12,
    color: '#999999',
  },
});

export default ShadowGenerator;