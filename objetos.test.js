const { 
    adicionarItem,
    atualizarUsuario,
    removerItem,
    ordenarPorIdade,
    filtrarAtivos,
    atualizarEstoque,
    agruparPorCategoria } = require('./objetos');

describe('adicionarItem', () => {
    test('deve adicionar um item à lista', () => {
        const lista = [1, 2, 3];
        const novoItem = 4;
        const resultado = adicionarItem(lista, novoItem);
        expect(resultado).toEqual([1, 2, 3, 4]);
        expect(lista).toEqual([1, 2, 3]);
    });
});

describe('atualizarUsuario', () => {
    test('deve atualizar os dados do usuário', () => {
        const usuario = { nome: 'João', idade: 25 };
        const novosDados = { idade: 26 };
        const resultado = atualizarUsuario(usuario, novosDados);
        expect(resultado).toEqual({ nome: 'João', idade: 26 });
        expect(usuario).toEqual({ nome: 'João', idade: 25 });
    });
});

describe('removerItem', () => {
    test('deve remover o item da lista', () => {
        const lista = [1, 2, 3, 4];
        const itemParaRemover = 3;
        const resultado = removerItem(lista, itemParaRemover);
        expect(resultado).toEqual([1, 2, 4]);
        expect(lista).toEqual([1, 2, 3, 4]);
    });
});

describe('ordenarPorIdade', () => {
    test('deve ordenar as pessoas por idade crescente', () => {
        const pessoas = [
            { nome: 'Maria', idade: 30 },
            { nome: 'João', idade: 25 },
            { nome: 'Ana', idade: 28 }
        ];
        const resultado = ordenarPorIdade(pessoas);
        expect(resultado).toEqual([
            { nome: 'João', idade: 25 },
            { nome: 'Ana', idade: 28 },
            { nome: 'Maria', idade: 30 }
        ]);
        expect(pessoas).toEqual([
            { nome: 'Maria', idade: 30 },
            { nome: 'João', idade: 25 },
            { nome: 'Ana', idade: 28 }
        ]);
    });
});

describe('filtrarAtivos', () => {
    test('deve retornar somente os usuários ativos', () => {
        const usuarios = [
            { nome: 'Ana', ativo: true },
            { nome: 'Bruno', ativo: false },
            { nome: 'Carla', ativo: true }
        ];
        const resultado = filtrarAtivos(usuarios);
        expect(resultado).toEqual([
            { nome: 'Ana', ativo: true },
            { nome: 'Carla', ativo: true }
        ]);
    });
});

describe('atualizarEstoque', () => {
    test('deve atualizar o estoque do produto', () => {
        const produtos = [
            { id: 1, nome: 'Produto A', estoque: 10 },
            { id: 2, nome: 'Produto B', estoque: 5 }
        ];
        const resultado = atualizarEstoque(produtos, 1, 15);
        expect(resultado).toEqual([
            { id: 1, nome: 'Produto A', estoque: 15 },
            { id: 2, nome: 'Produto B', estoque: 5 }
        ]);
    });
});

describe('agruparPorCategoria', () => {
    test('deve agrupar itens por categoria', () => {
        const itens = [
            { nome: 'Item 1', categoria: 'A' },
            { nome: 'Item 2', categoria: 'B' },
            { nome: 'Item 3', categoria: 'A' }
        ];
        const resultado = agruparPorCategoria(itens);
        expect(resultado).toEqual({
            A: ['Item 1', 'Item 3'],
            B: ['Item 2']
        });
    });
});

