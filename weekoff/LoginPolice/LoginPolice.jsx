import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Alert, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity 
} from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authService } from '../../services/authService';

export default function LoginPolice() {
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    if (!mobileNumber || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      const response = await authService.login(mobileNumber, password);
      
     await AsyncStorage.setItem('userToken', response.access_token);
    await AsyncStorage.setItem('userData', JSON.stringify(response.user)); 
    Alert.alert('Success', `Welcome ${response.user.name}!`);     
      // Refresh the app to show dashboard
      router.replace('/(tabs)');
      
    } catch (error) {
      console.error('Login error:', error);
      
      if (error.response) {
        Alert.alert('Login Failed', error.response.data.message || 'Invalid credentials');
      } else if (error.request) {
        Alert.alert('Network Error', 'Cannot connect to server. Please check your connection.');
      } else {
        Alert.alert('Error', 'Something went wrong');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.LPMain}>
      <View style={styles.LContainer}>
        <Text style={styles.LTitle}>Police Login</Text>
        
        <TextInput 
          placeholder='Mobile Number'
          style={styles.MNo}
          value={mobileNumber}
          onChangeText={setMobileNumber}
          keyboardType="phone-pad"
          autoCapitalize="none"
          placeholderTextColor="#999"
        />
        
        <TextInput 
          placeholder='Password'
          style={styles.Psw}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
          placeholderTextColor="#999"
        />
        
        <TouchableOpacity 
          style={[styles.Btn, loading && styles.BtnDisabled]} 
          onPress={handleLogin}
          disabled={loading}
        >
          <Text style={styles.BtnText}>
            {loading ? 'Logging in...' : 'Login'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  LPMain: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height:480,
    backgroundColor: '#e9dcdeff',
    paddingVertical: 20,
  },
  LContainer: {
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
    justifyContent: 'center',
    height: 320,
    width: 300,
    borderRadius: 10,
  },
  LTitle: {
    color: 'black',
    padding: 20,
    fontSize: 20,
    fontWeight: 'bold',
  },
  MNo: {
    margin: 10,
    width: 250,
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingLeft: 20,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  Psw: {
    margin: 10,
    width: 250,
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingLeft: 20,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  Btn: {
    backgroundColor: '#3498db',
    width: 250,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 10,
    borderRadius: 20,
  },
  BtnDisabled: {
    backgroundColor: '#bdc3c7',
  },
  BtnText: {
    color: 'white',
    fontWeight: 'bold',
  },
});