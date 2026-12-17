import React from 'react';
import {View,Text,Pressable,ScrollView,Image} from 'react-native';
import styles from './Estilo';

const ervas=[
 {n:'01',nome:'PEÔNIA',tipo:'FLOR • PERFUME DELICADO',desc:'Pétalas suaves e vistosas, muito apreciadas em jardins e registros botânicos.',img:'https://waxapothecary.com/cdn/shop/files/8015af03-ad15-4512-b198-1aa49247d800.webp?v=1738887389&width=600'},
 {n:'02',nome:'ARTEMÍSIA',tipo:'FOLHAS • AROMA HERBAL',desc:'Planta de folhas recortadas e perfume marcante, digna de uma página própria no herbário.',img:'https://images.squarespace-cdn.com/content/v1/5f18a13cad8e3551c5e8ad1a/1c74b13e-aa18-4ef7-b65a-4883e6b88e5e/IMG_1563.jpeg'},
 {n:'03',nome:'GENGIBRE',tipo:'RAIZ • NOTAS AROMÁTICAS',desc:'Raiz de aparência singular, tradicionalmente presente em cozinhas e compêndios de ervas.',img:'https://cdn.shopify.com/s/files/1/0014/4719/8797/files/Chinese_medicine_1024x1024.jpg?v=1722422906'}
];

export default function Arsenal({navigation}) {
 return (
  <ScrollView contentContainerStyle={styles.container}>
   <Pressable style={styles.voltar} onPress={()=>navigation.navigate('Inicio')}>
    <Text style={styles.voltarTexto}>← VOLTAR AO DIÁRIO</Text>
   </Pressable>
   <Text style={styles.eyebrow}>COMPÊNDIO BOTÂNICO • 01</Text>
   <Text style={styles.titulo}>CATÁLOGO DE ERVAS</Text>
   <Text style={styles.intro}>PÁGINAS DE ESTUDO SOBRE FLORES, FOLHAS E RAÍZES.</Text>
   {ervas.map(e=>(
    <View key={e.n} style={styles.ervaCard}>
     <Image source={{uri:e.img}} style={styles.ervaImage} resizeMode="cover"/>
     <View style={styles.ervaHeader}>
      <Text style={styles.numero}>{e.n}</Text>
      <Text style={styles.tipo}>{e.tipo}</Text>
     </View>
     <Text style={styles.nome}>{e.nome}</Text>
     <Text style={styles.descricao}>{e.desc}</Text>
    </View>
   ))}
   <Pressable style={styles.botao} onPress={()=>navigation.navigate('Herbario')}>
    <Text style={styles.botaoTexto}>VISITAR O JARDIM IMPERIAL ↗</Text>
   </Pressable>
  </ScrollView>
 );
}
