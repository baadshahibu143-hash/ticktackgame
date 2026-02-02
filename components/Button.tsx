import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "../components/Icons";



const Button = ({ press, btnLable }) => {
    return (
       
            <TouchableOpacity onPress={press}>
                <View style={{
                    borderWidth: 1,
                    height: 47,
                    width: 160,
                    justifyContent: 'center',
                    alignItems: 'center',
                    
                    borderRadius: 47,
                    
                }}>
                    <Text style={{
                        fontSize: 25,
                        fontWeight: 'bold',
                        color: '#19689cff',

                    }}>{btnLable} </Text></View>

            </TouchableOpacity>
           
        
    )
}

const styles = StyleSheet.create({
    container: {

    },
    p1: {}
})

export default Button;




 {/* <TouchableOpacity onPress={press}>
                <View >
                    <Text style={{
                        fontSize: 25,
                        fontWeight: 'bold',
                        color: '#fff',

                    }}>{btnLable1}</Text></View>
            </TouchableOpacity> */}