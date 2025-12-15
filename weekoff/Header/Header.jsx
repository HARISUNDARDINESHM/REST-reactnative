import React from 'react'
import { Image ,View ,Text,StyleSheet} from 'react-native';
export default function Header() {
  return (
    <View style={styles.HMain}>
    <View style={styles.ImageContainer}>
        <Image source={require('../Images/kk.png')} style={styles.Image1}/>
        <Image source={require('../Images/sp_sir.png')} style={styles.Image2}/>
    </View>
        <View style={styles.ContentContainer}>
            <Text style={{color:'#f0f0f0',fontSize:25}}>Kanniyakumari District Police</Text>
            <Text style={{color:'#f0f0f0',fontSize:15}}>Roster for Equitable Scheduling of TimeOff</Text>
            <Text style={{color:'#f0f0f0',fontSize:15}}>Web Portal for WeekOff</Text>
        </View>
    </View>
  );
}
const styles = StyleSheet.create({
    ImageContainer:{
        flexDirection:'row',
        paddingTop:20,
        marginTop:10,
        justifyContent:'space-evenly',
        backgroundColor:'#1a237e',

    },
    Image1:{
        height:140,
        width:140,
    },
    Image2:{
        height:130,
        width:130,

    },
    HMain:{
        height:300,
        alignItems:'center',
        justifyContent:'center',
        backgroundColor:'#1a237e',
        width:'100%',
        paddingTop:20
    }, 
    ContentContainer:{
        alignItems:'center',
        paddingTop:10,
        paddingBottom:20,
        backgroundColor:'#1a237e',
        gap:10
    },
});

