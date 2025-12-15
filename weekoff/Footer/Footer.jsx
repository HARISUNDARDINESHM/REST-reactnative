import React from 'react'
import { View,Text,StyleSheet } from 'react-native';
export default function Footer() {
  return (
    <View style={styles.FMain}>
        <View style={styles.FContent}>
        <Text style={{color:'#f0f0f0',fontSize:15}}>@2025 Kanniyakumari District Police. All rights reserved.</Text>
        <Text style={{color:'#f0f0f0',fontSize:15}}>For Technical Support,</Text>
        <Text style={{color:'#f0f0f0',fontSize:15}}>Contact : +91 6369508904, +91 7695883050</Text>
        </View>
    </View>

  );
}
const styles=StyleSheet.create({
    
    FContent:{
        flexDirection:'column',
        backgroundColor:'#1a237e',
        alignItems:'center',
        justifyContent:'center',
        padding:5,
        paddingBottom:25,
        paddingTop:20
    },
    FMain:{
              width:'100%',
              
    },
})
