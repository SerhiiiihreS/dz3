import {useRef, useEffect} from "react";

import { View, Text, StyleSheet, SafeAreaView, FlatList, Image,Animated } from "react-native";

const personaje = [
 {nombre: "Naruto", imagen: require("../assets/images/personaje/naruto.jpg"),clan:"Uzumaki"},
 {nombre: "Sasuke", imagen: require("../assets/images/personaje/sasuke.jpg"),clan:"Uchiha"},
 {nombre: "Sakura", imagen: require("../assets/images/personaje/sakura.jpg"),clan:"Haruno"},
 {nombre: "Kakashi", imagen: require("../assets/images/personaje/kakashi.jpg"),clan:"Hatake"},
 {nombre: "Itachi", imagen: require("../assets/images/personaje/itachi.jpg"),clan:"Uchiha"},
  {nombre: "Gaara", imagen: require("../assets/images/personaje/gaara.jpg"),clan:"Sabaku no Gaara"},
];

const fadeAnim=useRef(personaje.map(() => new Animated.Value(0))).current;

useEffect(() => {
  Animated.stagger(500, 
    fadeAnim.map(anim => 
      Animated.timing(anim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      })
    )
  ).start();
}, [fadeAnim]);

const renderItem = ({ item, index }) => (
  <Animated.View style={{ ...styles.item, opacity: fadeAnim[index] }}>
    <Image source={item.imagen} style={styles.itemImage} />
    <Text style={styles.itemText}>{item.nombre}</Text>
    <Text style={styles.itemText}>{item.clan}</Text>
  </Animated.View>
);  



export default function Layout() {
  return (

    <>
    <SafeAreaView style={styles.container}>
      <FlatList
        data={personaje}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        numColumns={2}
        contentContainerStyle={{ alignItems: 'center' }}
      />
    </SafeAreaView>
    </>

    );
}

const styles = StyleSheet.create({
  container:{
     flex:1, 
     justifyContent:"center",
      alignItems:"center",
      backgroundColor:"#f6f474ff",
      rowGap:10,
      flexDirection:"row",
    borderColor:"#000", 
    borderWidth:1,
    margin:10,
    borderRadius:8,
  },
  item:{
    width:150,
    height:200,
    borderRadius:8,
    borderColor:"#000",
    borderWidth:1,
    margin:10,
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    flexDirection:"column",
    backgroundColor:"#61dafb",
    padding:20,
  },
  itemText:{
    fontSize:20,
    color:"#000",
  },
  itemImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginBottom: 10,
  }
});


