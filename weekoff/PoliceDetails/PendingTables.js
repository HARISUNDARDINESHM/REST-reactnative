import React from 'react';
import { ScrollView, StyleSheet , View , Text} from 'react-native';

export default function PendingTables() {
  const data = [
    { id: 1, name: 'Hari', rank: 'HC6367' },
    { id: 2, name: 'Sundar', rank: 'PC1920' },
    { id: 3, name: 'Dinesh', rank: 'SI8888' },
  ];

  return (
    <ScrollView>
      <View style={styles.table}>
      <Text style={{fontSize:20,margin:10,color:'black'}}>Pending Request</Text>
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
    </ScrollView>
  );
}
export function LatestTable() {
  const data = [
    { id: 1, name: 'Hari', rank: 'HC6367' },
    { id: 2, name: 'Sundar', rank: 'PC1920' },
    { id: 3, name: 'Dinesh', rank: 'SI8888' },
  ];

  return (
    <ScrollView>
      <View style={styles.table}>
      <Text style={{fontSize:20,margin:10,color:'black'}}>Pending Request</Text>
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
});
