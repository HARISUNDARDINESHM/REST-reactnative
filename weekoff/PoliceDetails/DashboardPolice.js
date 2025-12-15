import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Button, Text, TouchableOpacity, Alert } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import LatestTable from './LatestTables';
import PendingTables from './PendingTables';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function RequestWeekoff() {
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const onChange = (event, selectedDate) => {
    setShowPicker(false); 
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  return (
    <View style={styles.reqMain}>
      <View style={styles.reqContainer}>
        <Text style={styles.infoText}>
          You are eligible for 1 approved weekoff per week (Sunday - Saturday)
        </Text>
      </View>
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionHeading}>Request WeekOff</Text>
        <View style={styles.pickerContainer}>
          <Button title="Select Date" onPress={() => setShowPicker(true)} />

          {showPicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display="calendar"
              onChange={onChange}
            />
          )}
          <Text style={{ marginTop: 10, fontSize: 16 }}>
            Selected Date: {date.toDateString()}
          </Text>
        </View>
      </View>
    </View>
  );
}

export default function DashboardPolice({ onLogout }) {
  const [officerData, setOfficerData] = useState(null);
  const [weekoffStats, setWeekoffStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ CORRECTED: Single fetchOfficerData function
  const fetchOfficerData = async () => {
    try {
      console.log('🔄 Starting to fetch officer data...');
      
      const userData = await AsyncStorage.getItem('userData');
      const token = await AsyncStorage.getItem('userToken');
      
      console.log('📱 UserData from AsyncStorage:', userData);
      console.log('🔑 Token exists:', !!token);
      
      if (userData && token) {
        const officer = JSON.parse(userData);
        console.log('👮 Parsed officer data:', officer);
        
        setOfficerData(officer);
        
        // Use your computer's IP address
        const API_BASE = 'http://192.168.68.129:3000';
        const url = `${API_BASE}/auth/police/profile?officerId=${officer.id}`;
        console.log('🌐 Fetching from URL:', url);
        
        const response = await fetch(url, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
        
        console.log('📡 API Response status:', response.status);
        
        if (response.ok) {
          const profileData = await response.json();
          console.log('📊 Profile data from API:', profileData);
          console.log('📈 Weekoff stats from API:', profileData.weekoffStats);
          
          setWeekoffStats(profileData.weekoffStats || {});
        } else {
          console.log('❌ API response not OK, using static values');
          setWeekoffStats({
            august: 1,
            last90Days: 1,
            availability: 'Available'
          });
        }
      } else {
        console.log('❌ No userData or token found in AsyncStorage');
      }
    } catch (error) {
      console.error('💥 Error fetching officer data:', error);
      setWeekoffStats({
        august: 1,
        last90Days: 1,
        availability: 'Available'
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOfficerData();
  }, []);

  const handleRefresh = () => {
    console.log("Refreshing data...");
    setLoading(true);
    fetchOfficerData();
  };

  // Static fallback data
  const staticData = {
    name: 'Tr. Hari M',
    rank: 'HC6367',
    station: 'UCEN PS',
    weekoffStats: {
      august: 1,
      last90Days: 1,
      availability: 'Available'
    }
  };

  // Use fetched data or fallback to static data
  const displayData = officerData ? {
    name: officerData.name || staticData.name,
    rank: officerData.rank || staticData.rank,
    station: officerData.station || staticData.station,
    weekoffStats: weekoffStats || staticData.weekoffStats
  } : staticData;

  console.log('🎯 Final display data:', displayData);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.Main}>      
      
      <View style={styles.top}>
        <Text style={styles.heading}>Police Dashboard</Text>
        <View style={styles.topButtons}>
          <TouchableOpacity style={styles.refresh} onPress={handleRefresh}>
            <Text style={styles.refText}>Refresh</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.details}>
        <View style={styles.d1}>
          <Text style={styles.text}>Name : {displayData.name}</Text>
        </View>
        <View style={styles.d2}>
          <Text style={styles.text}>Rank : {displayData.rank}</Text>
        </View>
        <View style={styles.d1}>
          <Text style={styles.text}>Station : {displayData.station}</Text>
        </View>
        <View style={styles.d2}>
          <Text style={styles.text}>Weekoff taken (August) : {displayData.weekoffStats.august}</Text>
        </View>
        <View style={styles.d1}>
          <Text style={styles.text}>Weekoff taken (last 90 days) : {displayData.weekoffStats.last90Days}</Text>
        </View>
        <View style={styles.d2}>
          <Text style={styles.text}>Availability Status : {displayData.weekoffStats.availability}</Text>
        </View>
      </View>

      <RequestWeekoff />
      <PendingTables />
      <LatestTable onLogout={onLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  Main: {
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingBottom: 20,
  },
  top: {
    flexDirection: 'row',
    width: 370,
    height: 50,
    justifyContent: 'space-between',
    padding: 10,
    backgroundColor: '#fff',
  },
  topButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  heading: {
    color: 'black',
    fontSize: 25,
    borderBottomColor: '#3498db',
    borderBottomWidth: 2,
  },
  refresh: {
    width: 80,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: 'blue',
    borderWidth: 2,
    borderRadius: 12,
  },
  refText: {
    color: 'blue',
    fontSize: 14,
  },
  details: {
    width: 350,
    marginTop: 10,
    paddingTop: 20,
    paddingBottom: 20,
    backgroundColor: '#fff',
    borderLeftColor: '#3498db',
    borderLeftWidth: 5,
    borderRadius: 10,
  },
  d1: {
    height: 40,
    backgroundColor: '#f1f1f1',
    justifyContent: 'center',
    marginLeft: 15,
    paddingLeft: 15,
  },
  d2: {
    height: 40,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    marginLeft: 15,
    paddingLeft: 15,
  },
  text: {
    color: 'black',
  },
  reqContainer: {
    marginTop: 10,
    padding: 10,
    width: '90%',
    backgroundColor: '#f1f1f1',
    borderRadius: 20,
  },
  infoText: {
    marginBottom: 5,
    fontSize: 14,
    color: 'black',
  },
  sectionHeading: {
    fontSize: 18,
    color: 'black',
    marginBottom: 10,
    backgroundColor: '#f1f1f1',
    marginTop: 10,
    padding: 10,
  },
  sectionContainer: {
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    marginTop: 10,
    paddingBottom: 10,
  },
  pickerContainer: {
    alignItems: 'flex-start',
    backgroundColor: '#f0f0f0',
    marginLeft: 20,
  },
  reqMain: {
    backgroundColor: 'white',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  loadingText: {
    fontSize: 18,
    color: 'black',
  },
  debugContainer: {
    backgroundColor: '#f8f9fa',
    padding: 10,
    margin: 5,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  debugText: {
    fontSize: 12,
    color: '#6c757d',
  },
});