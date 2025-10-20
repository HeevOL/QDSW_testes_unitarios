function inverterPalavra(palavra) {
    return palavra.split('').reverse().join('');
}
function contarOcorrencias(lista, valor) {
    return lista.filter(v => v === valor).length;
}
function normalizarTexto(texto) {

    return texto.trim().replace(/\s+/g, ' ').toLowerCase();
}

module.exports = {
    inverterPalavra,
    contarOcorrencias,
    normalizarTexto
};