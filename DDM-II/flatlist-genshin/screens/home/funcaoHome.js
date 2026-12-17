
export function alternarFavorito(favoritos, id) {

    if (favoritos.includes(id)) {
        return favoritos.filter(item => item !== id);
    }

    return [...favoritos, id];
}

export function filtrarStands(
    stands,
    pesquisa,
    favoritos,
    mostrarFavoritos
) {

    return stands.filter(stand => {

        const correspondePesquisa = stand.nome
            .toLowerCase()
            .includes(pesquisa.toLowerCase());

        const correspondeFavorito = mostrarFavoritos
            ? favoritos.includes(stand.id)
            : true;

        return correspondePesquisa && correspondeFavorito;
    });
}
