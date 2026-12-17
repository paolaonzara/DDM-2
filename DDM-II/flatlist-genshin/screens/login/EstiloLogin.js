import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#e9e4d4',
        justifyContent: 'center',
        paddingHorizontal: 28,
        paddingVertical: 28
    },
    imagem: {
        width: 170,
        height: 170,
        alignSelf: 'center',
        resizeMode: 'contain',
        marginBottom: 8
    },
    organizacao: {
        color: '#9a793e',
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 3,
        textAlign: 'center',
        marginBottom: 12
    },
    titulo: {
        color: '#29483f',
        fontSize: 34,
        fontWeight: '900',
        textAlign: 'center',
        letterSpacing: 5,
        lineHeight: 40
    },
    tituloDestaque: {
        color: '#b18b4b',
        fontSize: 45,
        fontWeight: '900',
        textAlign: 'center',
        letterSpacing: 7,
        lineHeight: 51
    },
    subtitulo: {
        color: '#61776e',
        fontSize: 11,
        letterSpacing: 3,
        textAlign: 'center',
        marginTop: 8
    },
    divisor: {
        height: 2,
        backgroundColor: '#b18b4b',
        marginVertical: 22
    },
    mensagem: {
        color: '#52665e',
        fontSize: 14,
        lineHeight: 21,
        textAlign: 'center',
        marginBottom: 15
    },
    label: {
        color: '#29483f',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 1,
        marginBottom: 7,
        marginTop: 12
    },
    input: {
        backgroundColor: '#f8f5eb',
        borderWidth: 1,
        borderColor: '#b9aa86',
        color: '#263c35',
        padding: 14,
        borderRadius: 8,
        fontSize: 17
    },
    botao: {
        backgroundColor: '#d8c69c',
        padding: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 24,
        borderRadius: 8,
        overflow: 'hidden'
    },
    rodape: {
        color: '#8a7957',
        fontSize: 12,
        letterSpacing: 2,
        textAlign: 'center',
        marginTop: 22
    }
});

export default styles;
