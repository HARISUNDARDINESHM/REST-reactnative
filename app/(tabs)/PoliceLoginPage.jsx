import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import LoginPolice from '../../weekoff/LoginPolice/LoginPolice.jsx';
import Header from '../../weekoff/Header/Header.jsx';
import Footer from '../../weekoff/Footer/Footer.jsx';

export default function PoliceLoginPage() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.PMain}>
        <Header />
        <LoginPolice />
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