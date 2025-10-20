const { inverterPalavra, contarOcorrencias, normalizarTexto } = require('./strings');

describe('inverterPalavra', () => {
    test('deve inverter uma palavra corretamente', () => {
        expect(inverterPalavra('hello')).toBe('olleh');
        expect(inverterPalavra('JavaScript')).toBe('tpircSavaJ');
    });

    test('deve retornar uma string vazia quando a palavra for vazia', () => {
        expect(inverterPalavra('')).toBe('');
    });
});

describe('contarOcorrencias', () => {
    test('deve contar corretamente as ocorrências de um valor na lista', () => {
        expect(contarOcorrencias([1, 2, 3, 2, 4, 2], 2)).toBe(3);
        expect(contarOcorrencias(['a', 'b', 'a', 'c'], 'a')).toBe(2);
    });
    test('deve retornar 0 quando o valor não estiver na lista', () => {
        expect(contarOcorrencias([1, 2, 3], 4)).toBe(0);
    });
});

describe('normalizarTexto', () => {
    test('deve normalizar o texto removendo espaços extras e convertendo para minúsculas', () => {
        expect(normalizarTexto('  Hello   World  ')).toBe('hello world');
        expect(normalizarTexto('JavaScript   is   Fun')).toBe('javascript is fun');
    });
    test('deve retornar uma string vazia quando o texto for vazio ou contiver apenas espaços', () => {
        expect(normalizarTexto('     ')).toBe('');
        expect(normalizarTexto('')).toBe('');
    });
});