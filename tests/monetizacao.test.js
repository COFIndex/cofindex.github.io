const { test } = require('node:test');
const assert = require('node:assert/strict');
const { linkApoio, linkLivro } = require('../monetizacao-utils.js');

test('aceita somente links de apoio HTTPS sem credenciais', () => {
    assert.equal(linkApoio('https://example.com/apoio'), 'https://example.com/apoio');
    for (const value of ['', undefined, 'javascript:alert(1)', 'http://example.com', 'https://user:pass@example.com']) {
        assert.equal(linkApoio(value), null);
    }
});

test('gera busca identificada por título e autor somente com tag válida', () => {
    assert.equal(linkLivro({ title: 'Livro' }, ''), null);
    assert.equal(linkLivro({ title: '' }, 'meutag-20'), null);
    assert.equal(linkLivro({ title: 'Livro' }, 'tag&outra'), null);
    const url = new URL(linkLivro({ title: 'História & Filosofia', author: 'Um Autor' }, 'meutag-20'));
    assert.equal(url.origin, 'https://www.amazon.com.br');
    assert.equal(url.searchParams.get('k'), 'História & Filosofia Um Autor');
    assert.equal(url.searchParams.get('tag'), 'meutag-20');
});
