import { StyleSheet, Text, View, SafeAreaView, StatusBar } from 'react-native';
import React, { useEffect } from 'react';
import ShadowGenerator from './ShadowGenerator';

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
      <View style={styles.footer}>
        <Text style={styles.footerText}>Built with React Native</Text>
      </View>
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
});