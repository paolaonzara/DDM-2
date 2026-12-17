import React from 'react';
import {View,Text,Pressable,ScrollView,Image} from 'react-native';
import styles from './Estilo';

export default function Home({navigation,route}) {
 const usuario=route.params?.usuario||'BOTICÁRIA';
 return (
  <ScrollView contentContainerStyle={styles.container}>
   <View style={styles.topBar}>
    <Text style={styles.topLabel}>DIÁRIO DE CAMPO • Nº 001</Text>
    <Pressable onPress={()=>navigation.replace('Login')}>
     <Text style={styles.sair}>FECHAR CADERNO ↗</Text>
    </Pressable>
   </View>
   <Image source={{uri:'https://images.squarespace-cdn.com/content/v1/5f18a13cad8e3551c5e8ad1a/1c74b13e-aa18-4ef7-b65a-4883e6b88e5e/IMG_1563.jpeg'}} style={styles.banner} resizeMode="cover"/>
   <Text style={styles.eyebrow}>BEM-VINDA(O) DE VOLTA, {usuario.toUpperCase()}</Text>
   <Text style={styles.titulo}>ENTRE ERVAS,{"\n"}SEGREDOS E DESCOBERTAS.</Text>
   <Text style={styles.descricao}>Este é o seu pequeno arquivo de estudos. Registre ingredientes, observe suas propriedades e explore os jardins em busca de novas inspirações para o diário.</Text>
   <View style={styles.statusBox}>
    <Text style={styles.statusLabel}>ESTADO DO CADERNO</Text>
    <Text style={styles.statusValue}>✦ PRONTO PARA NOVAS ANOTAÇÕES</Text>
    <View style={styles.barra}><View style={styles.barraInterna}/></View>
    <Text style={styles.statusSmall}>CALIGRAFIA: LEGÍVEL • PESQUISA: EM ANDAMENTO</Text>
   </View>
   <Text style={styles.secao}>ESCOLHA UMA SEÇÃO DO DIÁRIO</Text>
   <Pressable style={styles.card} onPress={()=>navigation.navigate('Ingredientes')}>
    <Image source={{uri:'https://cdn.shopify.com/s/files/1/0014/4719/8797/files/Chinese_medicine_1024x1024.jpg?v=1722422906'}} style={styles.cardImage}/>
    <View style={styles.cardTextos}>
     <Text style={styles.cardTitulo}>COMPÊNDIO DE ERVAS</Text>
     <Text style={styles.cardDescricao}>Ingredientes, aromas e propriedades</Text>
    </View>
    <Text style={styles.seta}>↗</Text>
   </Pressable>
   <Pressable style={styles.card} onPress={()=>navigation.navigate('Herbario')}>
    <Image source={{uri:'https://img.shetu66.com/2024/01/25/170618273913353893.png'}} style={styles.cardImage}/>
    <View style={styles.cardTextos}>
     <Text style={styles.cardTitulo}>JARDIM IMPERIAL</Text>
     <Text style={styles.cardDescricao}>Espécies e descobertas botânicas</Text>
    </View>
    <Text style={styles.seta}>↗</Text>
   </Pressable>
   <Text style={styles.rodape}>CADERNOS DA BOTICÁRIA • UM REGISTRO A CADA DESCOBERTA</Text>
  </ScrollView>
 );
}
