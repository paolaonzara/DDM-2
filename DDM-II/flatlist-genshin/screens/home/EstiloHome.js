import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#e9e4d4',
        paddingHorizontal: 16,
        paddingTop: 42
    },
    topo: {
        marginBottom: 14
    },
    marca: {
        color: '#9a793e',
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 3,
        marginBottom: 10
    },
    titulo: {
        color: '#29483f',
        fontSize: 29,
        fontWeight: '900',
        letterSpacing: 4,
        lineHeight: 34
    },
    tituloDestaque: {
        color: '#b18b4b',
        fontSize: 38,
        fontWeight: '900',
        letterSpacing: 6,
        lineHeight: 43
    },
    descricao: {
        color: '#61776e',
        fontSize: 18,
        letterSpacing: 1.4,
        marginTop: 8
    },
    linhaDecorativa: {
        height: 3,
        backgroundColor: '#b18b4b',
        width: '100%',
        marginBottom: 14
    },
    labelPesquisa: {
        color: '#29483f',
        fontSize: 14,
        fontWeight: 'bold',
        letterSpacing: 1.5,
        marginBottom: 7
    },
    input: {
        backgroundColor: '#f8f5eb',
        color: '#263c35',
        borderWidth: 1,
        borderColor: '#b9aa86',
        padding: 12,
        borderRadius: 8,
        marginBottom: 12,
        fontSize: 15
    },
    filtros: {
        flexDirection: 'row',
        gap: 9,
        marginBottom: 14
    },
    filtroBotao: {
        flex: 1,
        padding: 10,
        borderWidth: 1,
        borderColor: '#b9aa86',
        alignItems: 'center',
        borderRadius: 8,
        backgroundColor: '#f4f0e4'
    },
    filtroAtivo: {
        backgroundColor: '#31584b',
        borderColor: '#31584b'
    },
    filtroTexto: {
        color: '#52665e',
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 1
    },
    filtroTextoAtivo: {
        color: '#fffaf0'
    },
    cabecalhoLista: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 9
    },
    tituloLista: {
        color: '#29483f',
        fontWeight: 'bold',
        fontSize: 15,
        letterSpacing: 1.5
    },
    contador: {
        color: '#718278',
        fontSize: 12,
        letterSpacing: 0.5
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f8f5eb',
        borderWidth: 1,
        borderColor: '#d0c5a8',
        borderLeftWidth: 4,
        borderLeftColor: '#6b9883',
        padding: 9,
        marginBottom: 9,
        borderRadius: 9,
        minHeight: 126
    },
    cardAtivo: {
        backgroundColor: '#e2eadf',
        borderColor: '#b18b4b',
        borderLeftColor: '#b18b4b'
    },
    numeroCard: {
        width: 30,
        height: 38,
        backgroundColor: '#e9e1cc',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 7,
        borderRadius: 6
    },
    numeroTexto: {
        color: '#9a793e',
        fontWeight: 'bold',
        fontSize: 20
    },
    imagemPersonagem: {
        width: 300,
        height: 218,
        resizeMode: 'contain',
        marginRight: 8
    },
    cardConteudo: {
        flex: 1
    },
    tipoPersonagem: {
        color: '#9a793e',
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 0.5,
        marginBottom: 4
    },
    nomePersonagem: {
        color: '#29483f',
        fontWeight: '900',
        fontSize: 20,
        letterSpacing: 0.5
    },
    regiaoPersonagem: {
        color: '#718278',
        fontSize: 19,
        marginTop: 5
    },
    favorito: {
        padding: 3
    },
    estrela: {
        color: '#b18b4b',
        fontSize: 25
    },
    vazio: {
        color: '#718278',
        textAlign: 'center',
        marginTop: 25,
        fontSize: 15
    },
    detalhes: {
        backgroundColor: '#f4f0e4',
        borderWidth: 1,
        borderColor: '#b18b4b',
        padding: 12,
        marginTop: 7,
        marginBottom: 6,
        borderRadius: 9
    },
    detalhesTopo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    detalhesLabel: {
        color: '#9a793e',
        fontSize: 11,
        letterSpacing: 1,
        fontWeight: 'bold'
    },
    fechar: {
        color: '#29483f',
        fontSize: 20
    },
    detalhesNome: {
        color: '#29483f',
        fontSize: 20,
        fontWeight: '900',
        marginVertical: 7
    },
    detalhesInfo: {
        color: '#52665e',
        fontSize: 12,
        marginBottom: 4,
        lineHeight: 17
    },
    frase: {
        color: '#9a793e',
        fontWeight: 'bold',
        fontSize: 13,
        marginTop: 7
    },
    rodape: {
        color: '#8a7957',
        fontSize: 9,
        letterSpacing: 1,
        textAlign: 'center',
        paddingVertical: 8
    }
});

export default styles;
