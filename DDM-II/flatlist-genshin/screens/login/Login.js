import React, { useState } from 'react';
import { View, Text, TextInput, Button, Image, Alert } from 'react-native';
import styles from './EstiloLogin.js';
import { verificarLogin } from './funcaoLogin.js';

export default function Login({ navigation }) {
    const [usuario, setUsuario] = useState('');
    const [senha, setSenha] = useState('');

    function fazerLogin() {
        if (verificarLogin(usuario, senha)) {
            navigation.navigate('Home');
        } else {
            Alert.alert(
                'Acesso negado',
                'Viajante, confira seu usuário e sua senha.'
            );
        }
    }

    return (
        <View style={styles.container}>
            <Image
                source={{
                    uri: 'https://act-webstatic.hoyoverse.com/upload/contentweb/2022/07/18/6f0ef40157e95b0d59455c12f4d3f270_25548367455094352.png'
                }}
                style={styles.imagem}
            />

            <Text style={styles.organizacao}>GUILDA DE AVENTUREIROS</Text>
            <Text style={styles.titulo}>PORTAL DE</Text>
            <Text style={styles.tituloDestaque}>TEYVAT</Text>
            <Text style={styles.subtitulo}>REGISTRO DE VIAJANTES</Text>

            <View style={styles.divisor} />

            <Text style={styles.mensagem}>
                Entre para continuar sua jornada pelas sete nações.
            </Text>

            <Text style={styles.label}>Viajante</Text>
            <TextInput
                placeholder="Digite seu usuário"
                placeholderTextColor="#9aa9a4"
                style={styles.input}
                value={usuario}
                onChangeText={setUsuario}
            />

            <Text style={styles.label}>Senha</Text>
            <TextInput
                placeholder="Digite sua senha"
                placeholderTextColor="#9aa9a4"
                style={styles.input}
                secureTextEntry={true}
                value={senha}
                onChangeText={setSenha}
            />

            <View style={styles.botao}>
                <Button
                    title="INICIAR JORNADA"
                    onPress={fazerLogin}
                    color="#244d43"
                />
            </View>

            <Text style={styles.rodape}>QUE OS VENTOS TE GUIEM</Text>
        </View>
    );
}
