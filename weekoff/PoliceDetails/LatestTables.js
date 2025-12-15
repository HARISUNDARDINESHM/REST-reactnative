import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, Text, View, Alert } from 'react-native';

export default function LatestTable({ onLogout }) {
  const data = [
    { id: 1, name: 'Hari', rank: 'HC6367' },
    { id: 2, name: 'Sundar', rank: 'PC1920' },
    { id: 3, name: 'balaji', rank: 'SI8888' },
  ];

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        { 
          text: "Logout", 
          onPress: () => {
            // Call the parent's logout function
            if (onLogout) {
              onLogout();
            }
          } 
        }
      ]
    );
  };

  return (
    <ScrollView>
      <View style={styles.table}>
        <Text style={{fontSize:20,margin:10,color:'black'}}>Latest Weekoff Request</Text>
        <View style={styles.tableRow}>
          <Text style={[styles.cell, styles.header]}>#</Text>
          <Text style={[styles.cell, styles.header]}>Name</Text>
          <Text style={[styles.cell, styles.header]}>Rank</Text>
        </View>

        {data.map((row, index) => (
          <View key={row.id} style={styles.tableRow}>
            <Text style={styles.cell}>{index + 1}</Text>
            <Text style={styles.cell}>{row.name}</Text>
            <Text style={styles.cell}>{row.rank}</Text>
          </View>
        ))}
      </View>
      <View style={styles.WHBtnView}>
        <TouchableOpacity style={styles.WHBtn}>
          <Text style={styles.WHContent}>Weekoff History</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.LMain}>
        <TouchableOpacity style={styles.LBtn} onPress={handleLogout}>
          <Text style={{color:'white'}}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  table: {
    width:350,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    backgroundColor:'white',
    padding:15,
    marginTop:10,
    marginBottom:10,
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#ddd',
    backgroundColor:'white',
  },
  cell: {
    flex: 1,
    padding: 10,
    textAlign: 'center',
    color:'black',
  },
  header: {
    fontWeight: 'bold',
    backgroundColor: '#3498db',
    color:'white',
  },
  WHBtn:{
    width:150,
    height:45,
    alignItems:'center',
    justifyContent:'center',
  },
  WHContent:{
    color: 'white',
    fontWeight: 'bold',
  },
  WHBtnView:{
    width:150,
    height:45,
    alignItems:'center',
    justifyContent:'center',
    borderRadius:15,
    backgroundColor:'#3498db',
  },
  LBtn:{
    width:100,
    height:45,
    borderRadius:10,
    alignItems:'center',
    justifyContent:'center',
    backgroundColor:'red',
    marginTop:10,
  },  
  LMain:{
    backgroundColor:'white',
    width:'100%',
  },
});