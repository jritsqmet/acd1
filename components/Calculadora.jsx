import { Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, Vibration, View } from 'react-native'
import React, { useState } from 'react'

export default function Calculadora() {

    const [temperatura, setTemperatura] = useState(0)


    function transformar(){
        let C = (temperatura-32)/ 1.8
        Alert.alert("Transformación", "La temperatura es: "+ C)
        Vibration.vibrate(500)
    }


    return (
        <View>
            <Text style={{ fontSize: 50 }}>Calculadora</Text>
            <Image
                style={styles.img}
                source={{ uri: "https://cdn-icons-png.flaticon.com/512/2996/2996114.png" }} />

            <TextInput
                placeholder='Ingresar temperatura'
                style={styles.input}
                onChangeText={ (texto)=> setTemperatura(texto)  }
            />

            <TouchableOpacity style={styles.btn}  onPress={()=>transformar()}>
                <Text style={{fontSize:30}}>Calcular</Text>
                <Image  
                    style={styles.img2}
                    source={ require("../assets/images/fiebre.png")}
                />
            </TouchableOpacity>


        </View>
    )
}

const styles = StyleSheet.create({
    btn:{
        flexDirection:'row',
        backgroundColor:"#666",
        borderRadius:20,
        alignItems: 'center',
        width: "350"
    },
    img2:{
        width:110,
        height:110
    },
    input:{
        fontSize:40
    },
    img: {
        width: 100,
        height: 100,
        alignSelf: 'center'
    }
})