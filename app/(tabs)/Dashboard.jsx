import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Header from '../../weekoff/Header/Header.jsx';
import Footer from '../../weekoff/Footer/Footer.jsx';
import DashboardPolice from '../../weekoff/PoliceDetails/DashboardPolice.js';

export default function Dashboard({ onLogout }) {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.PMain}>
        <Header />
        <DashboardPolice onLogout={onLogout} />
        <Footer />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  PMain: {
    flexDirection: 'column',
    alignItems: 'center',    
    justifyContent: 'flex-start',
  },
  scrollContent: {
    flexGrow: 1,
  },
});