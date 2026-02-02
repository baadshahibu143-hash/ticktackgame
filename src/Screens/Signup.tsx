import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  Alert,
  Image,
  StyleSheet,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { useNavigation } from '@react-navigation/native';

const Signup = () => {
const navigation = useNavigation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

 
  const signUpUser = async () => {
    if (!email || !password || !name) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
     
      const userCredential = await auth().createUserWithEmailAndPassword(email, password);
      const uid = userCredential.user.uid;

    
      await firestore().collection('users').doc(uid).set({
        name,
        email,
         
        createdAt: firestore.FieldValue.serverTimestamp(),
      });

      Alert.alert('Success', 'Account created successfully!');
      navigation.navigate('Login');
    } catch (error: any) {
      console.error('Signup error:', error);
      if (error.code === 'auth/email-already-in-use') {
        Alert.alert('Error', 'That email address is already in use!');
      } else if (error.code === 'auth/invalid-email') {
        Alert.alert('Error', 'That email address is invalid!');
      } else {
        Alert.alert('Error', error.message);
      }
    }
  };


  return (
    <LinearGradient colors={['#3498db', '#ffffff']} style={styles.linearContainer}>
      <View style={styles.overlay}>
        <Image
          source={require('../../assets/images/Ttt.png')}
          resizeMode="center"
          style={styles.tttImage}
        />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>Signup & Register</Text>
        <Text style={styles.subtitle}>Welcome to the Tic Tac Toe Game</Text>
      </View>

      <View style={styles.signupContainer}>
        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#237fbdff"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#237fbdff"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          placeholderTextColor="#237fbdff"
          value={password}
          onChangeText={setPassword}
        />
      </View>

      <TouchableOpacity onPress={signUpUser}>
        <LinearGradient colors={['#237fbdff', '#fff']} style={styles.buttonContainer}>
          <Text style={styles.buttonText}>Signup</Text>
        </LinearGradient>
      </TouchableOpacity>

      <View style={styles.loginContainer}>
        <Text style={{ color: '#19689cff', fontSize: 15 }}>Have an Account? </Text>
        <TouchableOpacity onPress={()=>navigation.navigate('Login')}>
          <Text style={{ color: 'blue', fontSize: 17, fontWeight: 'bold' }}>Login</Text>
        </TouchableOpacity>
      </View>

     

    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  linearContainer: {
    flex: 1,
  },
  overlay: {
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tttImage: {
    width: '60%',
    height: '60%',
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#1c6596ff',
    textTransform: 'uppercase',
  },
  subtitle: {
    color: '#237fbdff',
    fontSize: 16,
    fontWeight: '800',
    fontStyle: 'italic',
    marginVertical: 10,
  },
  signupContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
  input: {
    width: 300,
    height: 40,
    margin: 12,
    borderWidth: 1,
    borderColor: '#48738dff',
    paddingLeft: 10,
  },
  buttonContainer: {
    width: 250,
    height: 45,
    alignSelf: 'center',
    marginTop: 15,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 27,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#19689cff',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    margin: 10,
  }
});

export default Signup;
