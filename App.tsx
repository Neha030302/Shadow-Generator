import { StyleSheet, Text, View, StatusBar } from 'react-native';
import React, { useEffect } from 'react';
import ShadowGenerator from './src/ShadowGenerator';
import { SafeAreaView } from 'react-native-safe-area-context';

const App = () => {
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then(json => console.log('Fetched data:', json))
      .catch(error => console.error('Fetch error:', error));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Shadow Generator App</Text>
        <Text style={styles.headerSubtitle}>Create beautiful shadows for React Native</Text>
      </View>
      <ShadowGenerator />
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#DFE6E9',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2D3436',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#636E72',
  },
  footer: {
    padding: 15,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#DFE6E9',
    alignItems: 'center',
  },
  footerText: {
    color: '#636E72',
    fontSize: 12,
  },
  testContainer: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  testTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
    textAlign: 'center',
  },
  testBox: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 12,
    alignSelf: 'center',
  },
  testText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    alignItems:'center',
    textAlign: 'center',
  },
  testSubtext: {
    color: '#FFFFFF',
    fontSize: 10,
    opacity: 0.9,
  },
  testNote: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
    marginTop: 8,
    fontStyle: 'italic',
  },
});