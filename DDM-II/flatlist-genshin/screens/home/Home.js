import React, { useState } from 'react';
import {
    View,
    Text,
    Image,
    TextInput,
    FlatList,
    TouchableOpacity
} from 'react-native';

import styles from './EstiloHome.js';
import { alternarFavorito, filtrarStands } from './funcaoHome.js';

export default function Home({ navigation }) {
    const [pesquisa, setPesquisa] = useState('');
    const [favoritos, setFavoritos] = useState([]);
    const [mostrarFavoritos, setMostrarFavoritos] = useState(false);
    const [selecionado, setSelecionado] = useState(null);

    // Galeria de personagens de Teyvat. Os campos foram mantidos
    // para continuar compatível com a função de filtro já existente.
    const personagens = [
        {
            id: '1',
            nome: 'AMBER',
            usuario: 'Mondstadt',
            poder: 'Dispara flechas flamejantes e usa Baron Bunny para distrair inimigos.',
            tipo: 'PYRO • ARCO',
            habilidade: 'CHUVA ARDENTE',
            imagem: 'https://act-webstatic.hoyoverse.com/upload/contentweb/2022/07/18/6f0ef40157e95b0d59455c12f4d3f270_25548367455094352.png'
        },
        {
            id: '2',
            nome: 'KAEYA',
            usuario: 'Mondstadt',
            poder: 'Conjura lâminas de gelo e congela os oponentes com sua habilidade Cryo.',
            tipo: 'CRYO • ESPADA',
            habilidade: 'Valsa Glacial',
            imagem: 'https://imgs.search.brave.com/xM85ahXEleMFKjMIDp8W9rHzdwdPR1t59UJn1BtGHe8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wYWlt/b24ubW9lL2ltYWdl/cy9jaGFyYWN0ZXJz/L2Z1bGwva2FleWEu/cG5n'
        },
        {
            id: '3',
            nome: 'LISA',
            usuario: 'Mondstadt',
            poder: 'Manipula eletricidade e invoca uma rosa relâmpago que atinge os inimigos.',
            tipo: 'ELECTRO • CATALISADOR',
            habilidade: 'Rosa Relâmpago',
            imagem: 'https://wiki.hoyolab.com/_ipx/f_webp/https%3A/bbs.hoyolab.com/hoyowiki/picture/character/%25E4%25B8%25BD%25E8%258E%258E/avatar.png'
        },
        {
            id: '4',
            nome: 'AETHER',
            usuario: 'Viajante • Teyvat',
            poder: 'Ressonância elemental: adapta suas habilidades ao elemento de uma Estátua dos Sete.',
            tipo: 'ANEMO • ESPADA',
            habilidade: 'Surto de Palma',
            imagem: 'https://imgs.search.brave.com/qpr8G3gIURPwm7EfGeGRCIt1j-52NK6AopXfpT9M8bs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMuemVyb2NoYW4u/bmV0L0FldGhlci4x/MDI0LjMxMjI5OTMu/d2VicA'
        },
        {
            id: '5',
            nome: 'LUMINE',
            usuario: 'Viajante • Teyvat',
            poder: 'Canaliza o poder elemental das nações para abrir caminho em sua jornada.',
            tipo: 'ANEMO • ESPADA',
            habilidade: ' redemoinho da palma',
            imagem: 'https://imgs.search.brave.com/QQsGYWmh7-xbzn4afzYTmEsZ772rFLPe8haFaAhTpyQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMtd2l4bXAtZWQz/MGE4NmI4YzRjYTg4/Nzc3MzU5NGMyLndp/eG1wLmNvbS9mL2Zi/NmEwMGI0LTljZGMt/NDAxZC05YTYxLTQx/ZmRiZTlkMDljZS9k/Zm80YjdmLWVmZTRi/NTVmLTczM2UtNGY4/Yy05OWZiLTIzMGM2/OWEwYTUzMC5wbmcv/djEvZmlsbC93XzEy/ODAsaF8xMzczL2x1/bWluZV9yZW5kZXJf/X2J5X3llc3Npbmdf/ZGZvNGI3Zi1mdWxs/dmlldy5wbmc_dG9r/ZW49ZXlKMGVYQWlP/aUpLVjFRaUxDSmhi/R2NpT2lKSVV6STFO/aUo5LmV5SnpkV0lp/T2lKMWNtNDZZWEJ3/T2pkbE1HUXhPRGc1/T0RJeU5qUXpOek5o/TldZd1pEUXhOV1Zo/TUdReU5tVXdJaXdp/YVhOeklqb2lkWEp1/T21Gd2NEbzNaVEJr/TVRnNE9UZ3lNalkw/TXpjellUVm1NR1Ew/TVRWbFlUQmtNalps/TUNJc0ltOWlhaUk2/VzF0N0ltaGxhV2Rv/ZENJNklqdzlNVE0z/TXlJc0luQmhkR2dp/T2lJdlppOW1Zalpo/TURCaU5DMDVZMlJq/TFRRd01XUXRPV0Uy/TVMwME1XWmtZbVU1/WkRBNVkyVXZaR1p2/TkdJM1ppMWxabVUw/WWpVMVppMDNNek5s/TFRSbU9HTXRPVGxt/WWkweU16QmpOamxo/TUdFMU16QXVjRzVu/SWl3aWQybGtkR2dp/T2lJOFBURXlPREFp/ZlYxZExDSmhkV1Fp/T2xzaWRYSnVPbk5s/Y25acFkyVTZhVzFo/WjJVdWIzQmxjbUYw/YVc5dWN5SmRmUS43/NmpodlZiX1RTb3Vo/Yl9HdmJab2V5UTMt/TmhYMU5YZU56cklG/ZTUxSUpv'
        }
    ];

    const listaFiltrada = filtrarStands(
        personagens,
        pesquisa,
        favoritos,
        mostrarFavoritos
    );

    function clicarFavorito(id) {
        setFavoritos(prev => alternarFavorito(prev, id));
    }

    function renderizarPersonagem({ item, index }) {
        const favorito = favoritos.includes(item.id);
        const ativo = selecionado?.id === item.id;

        return (
            <TouchableOpacity
                style={[styles.card, ativo && styles.cardAtivo]}
                onPress={() => setSelecionado(item)}
                activeOpacity={0.85}
            >
                <View style={styles.numeroCard}>
                    <Text style={styles.numeroTexto}>
                        {String(index + 1).padStart(2, '0')}
                    </Text>
                </View>

                <Image
                    source={{ uri: item.imagem }}
                    style={styles.imagemPersonagem}
                />

                <View style={styles.cardConteudo}>
                    <Text style={styles.tipoPersonagem}>{item.tipo}</Text>
                    <Text style={styles.nomePersonagem}>{item.nome}</Text>
                    <Text style={styles.regiaoPersonagem}>
                        REGIÃO: {item.usuario}
                    </Text>
                </View>

                <TouchableOpacity
                    onPress={() => clicarFavorito(item.id)}
                    style={styles.favorito}
                >
                    <Text style={styles.estrela}>
                        {favorito ? '★' : '☆'}
                    </Text>
                </TouchableOpacity>
            </TouchableOpacity>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.topo}>
                <Text style={styles.marca}>GUILDA DE AVENTUREIROS</Text>
                <Text style={styles.titulo}>ARQUIVO DE</Text>
                <Text style={styles.tituloDestaque}>TEYVAT</Text>
                <Text style={styles.descricao}>
                    COMPÊNDIO DE PERSONAGENS E ELEMENTOS
                </Text>
            </View>

            <View style={styles.linhaDecorativa} />

            <Text style={styles.labelPesquisa}>BUSCAR VIAJANTE</Text>
            <TextInput
                style={styles.input}
                placeholder="Digite o nome de um personagem..."
                placeholderTextColor="#82938a"
                value={pesquisa}
                onChangeText={setPesquisa}
            />

            <View style={styles.filtros}>
                <TouchableOpacity
                    style={[styles.filtroBotao, !mostrarFavoritos && styles.filtroAtivo]}
                    onPress={() => setMostrarFavoritos(false)}
                >
                    <Text style={[styles.filtroTexto, !mostrarFavoritos && styles.filtroTextoAtivo]}>
                        TODOS
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.filtroBotao, mostrarFavoritos && styles.filtroAtivo]}
                    onPress={() => setMostrarFavoritos(true)}
                >
                    <Text style={[styles.filtroTexto, mostrarFavoritos && styles.filtroTextoAtivo]}>
                        ★ FAVORITOS
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={styles.cabecalhoLista}>
                <Text style={styles.tituloLista}>PERSONAGENS</Text>
                <Text style={styles.contador}>
                    {listaFiltrada.length} ENCONTRADOS
                </Text>
            </View>

            <FlatList
                data={listaFiltrada}
                keyExtractor={(item) => item.id}
                renderItem={renderizarPersonagem}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <Text style={styles.vazio}>
                        NENHUM VIAJANTE ENCONTRADO.
                    </Text>
                }
            />

            {selecionado && (
                <View style={styles.detalhes}>
                    <View style={styles.detalhesTopo}>
                        <Text style={styles.detalhesLabel}>
                            REGISTRO DO AVENTUREIRO
                        </Text>
                        <TouchableOpacity onPress={() => setSelecionado(null)}>
                            <Text style={styles.fechar}>✕</Text>
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.detalhesNome}>{selecionado.nome}</Text>
                    <Text style={styles.detalhesInfo}>
                        ORIGEM: {selecionado.usuario}
                    </Text>
                    <Text style={styles.detalhesInfo}>
                        AFINIDADE: {selecionado.tipo}
                    </Text>
                    <Text style={styles.detalhesInfo}>
                        HABILIDADE: {selecionado.poder}
                    </Text>
                    <Text style={styles.frase}>
                        ✦ {selecionado.habilidade} ✦
                    </Text>
                </View>
            )}

            <Text style={styles.rodape}>
                QUE AS SETE NAÇÕES ILUMINEM SUA JORNADA
            </Text>
        </View>
    );
}
