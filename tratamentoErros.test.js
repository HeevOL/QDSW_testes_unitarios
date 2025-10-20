const {
    buscarUsuarioPorId,
    validarSenha,
    calcularDesconto
} = require('./tratamentoErros');

describe('buscarUsuarioPorId', () => {
    test('deve retornar o usuário quando o ID existir', () => {
        const usuarios = [
            { id: 1, nome: 'João' },
            { id: 2, nome: 'Maria' }
        ];
        const resultado = buscarUsuarioPorId(usuarios, 1);
        expect(resultado).toEqual({ id: 1, nome: 'João' });
    });

    test('deve lançar erro quando o ID não existir', () => {
        const usuarios = [
            { id: 1, nome: 'João' },
            { id: 2, nome: 'Maria' }
        ];
        expect(() => buscarUsuarioPorId(usuarios, 3)).toThrow("Usuário não encontrado");
    });
});

describe('validarSenha', () => {
    test('deve validar senha correta', () => {
        expect(validarSenha('senha123')).toBe(true);
    });
    test('deve lançar erro para senha com menos de 6 caracteres', () => {
        expect(() => validarSenha('123')).toThrow("Senha deve ter ao menos 6 caracteres");
    });
    test('deve lançar erro para senha sem números', () => {
        expect(() => validarSenha('senha')).toThrow("Senha deve conter ao menos 1 número");
    });
});

describe('calcularDesconto', () => {
    test('deve calcular desconto corretamente', () => {
        expect(calcularDesconto(100, 10)).toBe(90);
        expect(calcularDesconto(200, 25)).toBe(150);
    });
    test('deve lançar erro para valor negativo', () => {
        expect(() => calcularDesconto(-100, 10)).toThrow("Valor não pode ser negativo");
    });
    test('deve lançar erro para percentual fora do intervalo', () => {
        expect(() => calcularDesconto(100, -5)).toThrow("Percentual deve estar entre 0 e 100");
        expect(() => calcularDesconto(100, 150)).toThrow("Percentual deve estar entre 0 e 100");
    });
});