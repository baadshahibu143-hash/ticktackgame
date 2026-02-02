import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { GoogleSignin } from '@react-native-google-signin/google-signin';
// import { getAuth, GoogleAuthProvider, signInWithCredential, signInWithEmailAndPassword } from "@react-native-firebase/auth";
import  { getAuth, signInWithCredential, signInWithEmailAndPassword } from "@react-native-firebase/auth";
import LinearGradient from "react-native-linear-gradient";
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';



const Login = () => {
    const navigation = useNavigation();

     const [email, setEmail] = useState('');
  const [password, setPassword] = useState("");



    useEffect(() => {
        GoogleSignin.configure({
            webClientId: '23769751491-lfk1q66b0c3l24kvm2lql4fl0rkhmfih.apps.googleusercontent.com',
            offlineAccess: false,
            
        });
    }, []);

    const onGoogleButtonPress = async () => {
        await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
        await GoogleSignin.signOut();
        const signinResult = await GoogleSignin.signIn();
      
        console.log(signinResult);
        // setUserInfo(signinResult);
        let idToken = signinResult.data?.idToken;
        if (!idToken) {
            idToken = signinResult.idToken;
        }
        if (!idToken) {
            throw new Error('No idToken found');
        }
        // Create a Google credential with the token
        const googleCredential = auth.GoogleAuthProvider.credential(idToken);

        const userCredential = await signInWithCredential(getAuth(), googleCredential);
        console.log('User signed in with Google:', userCredential.user);


        const userId = userCredential.user.uid;
        navigation.navigate('UserDashboard', { uid: userId })
    }

     



 
  const signInUser = async () => {
    signInWithEmailAndPassword(getAuth(), email, password)
      .then(userCredential => {
        const uid = userCredential.user.uid;
        firestore().collection('users').doc(uid).get().then(documentSnapshot => {
          if (documentSnapshot.exists()) {
            const userData = documentSnapshot.data();

          }
          navigation.navigate('UserDashboard', { uid: uid});
        })
      })
      .catch(error => {
        if (error.code === 'auth/email-already-in-use') {
          console.log('That email address is already in use!');
        }
        if (error.code === 'auth/invalid-email') {
          console.log('That email address is invalid!');
        }
        console.error(error);
      });
  }


   return (
    <LinearGradient colors={["#3498db", "#ffffff"]} style={styles.linearContainer}>
      <View style={styles.overlay}>
        <Image
          source={require("../../assets/images/Ttt.png")}
          resizeMode="center"
          style={styles.tttImage}
        />
      </View>

      <View style={styles.centeredText}>
        <Text style={styles.welcomeText}>Welcome Back to app</Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Email"
          placeholderTextColor={"#237fbdff"}
          style={styles.input}
          value={email}
          onChangeText={(value) => setEmail(value)}
        />
        <TextInput
          placeholder="Password"
          secureTextEntry={true}
          placeholderTextColor={"#237fbdff"}
          style={styles.input}
          value={password}
          onChangeText={(value) => setPassword(value)}
        />
        <TouchableOpacity>
          <View style={{ alignItems: "flex-end", marginRight: 40 }}>
            <Text style={styles.forgetPassword}>Forget Password !</Text>
          </View>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => signInUser()}>
        <LinearGradient colors={["#237fbdff", "#fff"]} style={styles.buttonContainer}>
          <Text style={styles.loginText}>Login</Text>
        </LinearGradient>
      </TouchableOpacity>

      <View style={styles.signupContainer}>
        <Text style={{ fontSize: 14 }}>Don't have any account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
          <Text style={{ fontSize: 14, color: "blue", fontWeight: "bold" }}>
            Signup
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.horizontalline}>
      </View>

      <TouchableOpacity onPress={() => onGoogleButtonPress()} style={{ marginVertical: 10 }} >
        <LinearGradient colors={['#237fbdff', '#fff']} style={styles.buttonContainer}>
          <Text style={styles.buttonText}>Google Sigin</Text>
        </LinearGradient>
      </TouchableOpacity>

     
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  linearContainer: {
    flex: 1,
  },
  overlay: {
    height: 300,
    justifyContent: "center",
    alignItems: "center",
  },
  tttImage: {
    width: "60%",
    height: "60%",
  },
  centeredText: {
    justifyContent: "center",
    alignItems: "center",
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: "900",
    color: "#19689cff",
  },
  inputContainer: {
    height: 150,
    width: 350,
    margin: 20,
    marginLeft: 50,
  },
  input: {
    width: 300,
    height: 40,
    margin: 12,
    borderWidth: 1,
    paddingLeft: 10,
    borderColor: "#48738dff",
  },
  forgetPassword: {
    color: "#024470ff",
    fontSize: 16,
    fontWeight: "bold",
  },
  buttonContainer: {
    backgroundColor: "#fff",
    height: 47,
    width: 260,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 84,
    borderRadius: 27,
    borderWidth: 1,
  },
  loginText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#19689cff",
    textTransform: "uppercase",
  },
  signupContainer: {
    flexDirection: "row",
    gap: 6,
    justifyContent: "center",
    alignItems: "center",
    margin: 15,
  },
  horizontalline: {
    marginVertical: 10,
    height: 1,
    width: 300,
    backgroundColor: 'grey',
    alignSelf: 'center'
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#19689cff',
  }
});

export default Login;
