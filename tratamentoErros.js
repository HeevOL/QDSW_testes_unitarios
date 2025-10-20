/*
buscarUsuarioPorId(lista, id): Recebe um array de objetos `{ id, nome }`
e retorna o usuário com o `id` informado.
Se não existir, **lança um erro** `"Usuário não encontrado"`.
*/
function buscarUsuarioPorId(lista, id) {
    const usuario = lista.find(u => u.id === id);
    if (!usuario) {
        throw new Error("Usuário não encontrado");
    }
    return usuario;
}

/*
validarSenha(senha): Valida se a senha atende aos requisitos mínimos:
* Ao menos 6 caracteres
* Contém pelo menos **1 número**
Se não atender, **lança erro** com mensagens específicas.
*/
function validarSenha(senha) { 
    if (senha.length < 6) {
        throw new Error("Senha deve ter ao menos 6 caracteres");
    }
    if (!/\d/.test(senha)) {
        throw new Error("Senha deve conter ao menos 1 número");
    }
    return true;
}

/*
function calcularDesconto(valor, percentual)
Calcula o desconto de um valor com base em um percentual.
Lança erro se:
* `valor` for negativo;
* `percentual` for menor que 0 ou maior que 100.

*/
function calcularDesconto(valor, percentual) { 
    if (valor < 0) {
        throw new Error("Valor não pode ser negativo");
    }
    if (percentual < 0 || percentual > 100) {
        throw new Error("Percentual deve estar entre 0 e 100");
    }
    return valor - (valor * (percentual / 100));
}

module.exports = {
    buscarUsuarioPorId,
    validarSenha,
    calcularDesconto
};
