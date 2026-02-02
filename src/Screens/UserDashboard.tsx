
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../../components/Button";
import LinearGradient from "react-native-linear-gradient";
import { useNavigation, useRoute } from "@react-navigation/native";

const UserDashboard = () => {
  
  const navigation = useNavigation();

  const [name, setName] = useState('')
  const [wins, setWins] = useState<number>(0)
  const [losses, setLosses] = useState<number>()
  const [avatar, setAvatar] = useState (null)


  const addWins = ()=>{
    setWins((wins)=>{
        return wins + 1;
    })
  }

  const addLosses = ()=>{
    setLosses((losses)=>{
        return losses;
    })
  }


  return (
    <SafeAreaView style={styles.container}>
         <LinearGradient colors={['#3498db', '#ffffff']} style={styles.linearContainer}>
        <View style={{justifyContent:'center', alignSelf:'center', width:300,height:300, padding:50}}>
            <Image style={styles.profileImage} source={require('../../assets/images/Profile.png')} resizeMode="center" />
            <Text style={{
                fontSize:50,
                fontWeight:'bold',
                padding:25,
                color:'#fff'
            }}>Ibrahim</Text>
        </View>
        <View style={styles.statusContainer}>
            <View style={{justifyContent:'flex-end',marginBottom:10}}>
                <Text>{wins}</Text>
                <Text style={{fontSize:20, color:'#fff'}}>Wins</Text>
            </View>
            <View style={{justifyContent:'flex-end',marginBottom:10}}>
                <Text>{losses}</Text>
                <Text style={{fontSize:20, color:'#fff'}}>Losses</Text>
            </View>

        </View>

        <TouchableOpacity style={styles.buttonContainer} onPress={()=> navigation.navigate('Game')}>
            <Text style={{color:'#fff', fontSize:25, fontWeight:'bold'}} >Start New Game</Text>    
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonContainer}>
            <Text style={{color:'#fff', fontSize:25, fontWeight:'bold'}}>Invite Friends</Text>
        </TouchableOpacity>
        
      </LinearGradient>
    </SafeAreaView>
  );
};

export default UserDashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#3498db",
    // padding: 20,
  },
  linearContainer: {
        flex: 1,
    },
  profileImage:{
    width:200,
    height:150,
    
  },
  statusContainer:{
    flexDirection:'row',
    backgroundColor:'#3498db',
    width:350,
    height:100,
    justifyContent:'center',
    alignSelf:'center',
    borderColor:'#fff',
    borderWidth:1,
    borderRadius: 15,
    elevation:5,
    gap:180,
  },
  buttonContainer:{
    justifyContent:'center',
    alignSelf:'center',
    alignItems:'center',
    width:300,
    height:80,
    backgroundColor:'#3498db',
    borderColor:'white',
    borderWidth:1,
    borderRadius:16,
    margin:30,
    
  }
 
});
