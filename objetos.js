/*
adicionarItem(lista, item):
retorna uma nova lista com item adicionado
*/
function adicionarItem(lista, item) {
    return [...lista, item];
}
/*
atualizarUsuario(usuario, novosDados):
retorna um novo objeto com os dados atualizados
*/
function atualizarUsuario(usuario, novosDados) {
    return { ...usuario, ...novosDados };
}
/*
Retorna uma nova lista sem o item informado (se existir).
*/
function removerItem(lista, item) {
    return lista.filter(i => i !== item);
}
/*
Recebe um array de objetos { nome, idade } e
retorna um novo array ordenado por idade crescente.
*/
function ordenarPorIdade(pessoas) {
    return [...pessoas].sort((a, b) => a.idade - b.idade);
}
/*
Recebe um array de objetos { nome, ativo }
e retorna somente os ativos (ativo === true).
*/
function filtrarAtivos(usuarios) {
    return usuarios.filter(usuario => usuario.ativo);
}
/*
Recebe um array de objetos { id, nome, estoque }

e retorna novo array com o produto atualizado.
*/
function atualizarEstoque(produtos, id, novoEstoque) {
    return produtos.map(produto => {
        if (produto.id === id) {
            return { ...produto, estoque: novoEstoque };
        }
        return produto;
    });
}
/*
Recebe um array de objetos { nome, categoria } e
retorna um objeto agrupando por categoria.
*/
function agruparPorCategoria(itens) {
    return itens.reduce((acc, item) => {
        acc[item.categoria] = acc[item.categoria] || [];
        acc[item.categoria].push(item.nome);
        return acc;
    }, {});
}

module.exports = {
    adicionarItem,
    atualizarUsuario,
    removerItem,
    ordenarPorIdade,
    filtrarAtivos,
    atualizarEstoque,
    agruparPorCategoria
};