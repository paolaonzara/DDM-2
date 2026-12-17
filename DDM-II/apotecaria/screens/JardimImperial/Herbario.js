import React from 'react';
import {View,Text,Pressable,ScrollView,Image} from 'react-native';
import styles from './Estilo';

const jardins=[
 {n:'01',nome:'PAVILHÃO DAS PEÔNIAS',sub:'CANTEIRO ORNAMENTAL',desc:'Um recanto de flores delicadas, cores intensas e fragrâncias que merecem ser registradas.',img:'https://waxapothecary.com/cdn/shop/files/8015af03-ad15-4512-b198-1aa49247d800.webp?v=1738887389&width=600'},
 {n:'02',nome:'ESTUFA DAS RAÍZES',sub:'COLEÇÃO DE INGREDIENTES',desc:'Prateleiras e recipientes guardam raízes, sementes e folhas para observação e catalogação.',img:'https://img.shetu66.com/2024/01/25/170618273913353893.png'}
];

export default function Herbario({navigation}) {
 return (
  <ScrollView contentContainerStyle={styles.container}>
   <Pressable style={styles.voltar} onPress={()=>navigation.navigate('Inicio')}>
    <Text style={styles.voltarTexto}>← VOLTAR AO DIÁRIO</Text>
   </Pressable>
   <Text style={styles.eyebrow}>CADERNO DE EXPLORAÇÃO • 02</Text>
   <Text style={styles.titulo}>JARDIM IMPERIAL</Text>
   <Text style={styles.intro}>LOCAIS DE OBSERVAÇÃO E DESCOBERTA BOTÂNICA.</Text>
   {jardins.map(j=>(
    <View key={j.n} style={styles.jardimCard}>
     <Image source={{uri:j.img}} style={styles.jardimImage} resizeMode="cover"/>
     <View style={styles.jardimInfo}>
      <Text style={styles.subtitulo}>{j.sub}</Text>
      <Text style={styles.nome}>{j.nome}</Text>
      <Text style={styles.descricao}>{j.desc}</Text>
     </View>
    </View>
   ))}
   <Pressable style={styles.botao} onPress={()=>navigation.navigate('Ingredientes')}>
    <Text style={styles.botaoTexto}>CONSULTAR O COMPÊNDIO ↗</Text>
   </Pressable>
   <Text style={styles.rodape}>OBSERVE COM CUIDADO • ANOTE CADA DESCOBERTA</Text>
  </ScrollView>
 );
}
