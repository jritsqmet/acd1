import { FlatList, StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'

import datos from '../assets/data/menu.json'

export default function Menu() {
    const  menu = datos
    //console.log(menu);
    

  return (
    <View>
      <Text style={{fontSize:60}}>Menu</Text>
      <FlatList
        data = {menu}
        renderItem={ ( {item} ) =>
            <TouchableOpacity style={styles.container}>
                <Text>{item.strCategory}</Text>
                <View style={{flexDirection:'row'}}>
                    <Image 
                        style={styles.img}
                        source={{ uri: item.strCategoryThumb}}
                    />
                    <Text style={{width:100}}>{item.strCategoryDescription}</Text>
                </View>
            </TouchableOpacity>            
        }
      />
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        backgroundColor: "#666",
        width: 400,
        margin:5,
        borderRadius:50,
        paddingHorizontal:50
    },
    img:{
        width:150,
        height:150,
        resizeMode:'contain'
    }
})