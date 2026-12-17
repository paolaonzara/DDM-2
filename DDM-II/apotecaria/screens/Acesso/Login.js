import React, {useState} from 'react';
import {Text, TextInput, Pressable, Image, Alert, ScrollView} from 'react-native';
import styles from './Estilo';

export default function Login({navigation}) {
 const [usuario,setUsuario]=useState('');
 const [senha,setSenha]=useState('');

 function entrar() {
  if(!usuario.trim()||!senha.trim()) {
   Alert.alert('Acesso necessário','Preencha seu nome e a palavra-chave para entrar no diário.');
   return;
  }
  navigation.replace('Inicio',{usuario:usuario.trim()});
 }

 return (
  <ScrollView contentContainerStyle={styles.container}>
   <Image source={{uri:'https://zygoteai.oss-accelerate.aliyuncs.com/picture/ef9dcec7-14ff-4ddd-9706-3c61d9290f72.png'}} style={styles.hero} resizeMode="cover"/>
   <Text style={styles.logoTop}>CADERNOS DA FARMÁCIA IMPERIAL</Text>
   <Text style={styles.logo}>O DIÁRIO DA</Text>
   <Text style={styles.subLogo}>PEQUENA BOTICÁRIA • REGISTROS E DESCOBERTAS</Text>
   <Text style={styles.titulo}>ENTRADA DO ATELIÊ</Text>
   <Text style={styles.label}>NOME DA BOTICÁRIA / BOTICÁRIO</Text>
   <TextInput value={usuario} onChangeText={setUsuario} placeholder="Como devemos chamar você?" placeholderTextColor="#9A927F" style={styles.input} autoCapitalize="words"/>
   <Text style={styles.label}>PALAVRA-CHAVE</Text>
   <TextInput value={senha} onChangeText={setSenha} placeholder="Digite sua palavra-chave" placeholderTextColor="#9A927F" style={styles.input} secureTextEntry/>
   <Pressable style={styles.botao} onPress={entrar}>
    <Text style={styles.botaoTexto}>ABRIR MEU DIÁRIO ✦</Text>
   </Pressable>
   <Text style={styles.rodape}>ANOTAÇÕES, ERVAS E PEQUENOS MISTÉRIOS DO PALÁCIO</Text>
  </ScrollView>
 );
}
