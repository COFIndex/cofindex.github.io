(function (root) {
    function linkApoio(value) {
        try {
            const url = new URL(value);
            return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
        } catch (_) {
            return null;
        }
    }

    function linkLivro(livro, tag) {
        if (typeof tag !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(tag.trim()) ||
            !livro || typeof livro.title !== 'string' || !livro.title.trim()) return null;
        const url = new URL('https://www.amazon.com.br/s');
        url.searchParams.set('k', [livro.title, livro.author].filter(Boolean).join(' '));
        url.searchParams.set('tag', tag.trim());
        return url.href;
    }

    const api = { linkApoio, linkLivro };
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
    else root.MonetizacaoUtils = api;
})(typeof window !== 'undefined' ? window : globalThis);
