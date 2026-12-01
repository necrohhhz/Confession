# confessions.

Um mural anônimo de confissões, feito com HTML, CSS e JavaScript puro.

## Como executar
1. Extraia o ZIP.
2. Abra `index.html` no navegador.
3. Para publicar na internet, envie os três arquivos (`index.html`, `style.css` e `app.js`) para GitHub Pages, Netlify ou Vercel.

## O que já funciona
- Publicar confissões anônimas (limite de 500 caracteres).
- Categorias: desabafo, amor, saudade, pensamento e esperança.
- Filtros por recentes e populares.
- Pesquisa por texto/categoria.
- Curtidas e denúncias demonstrativas.
- Layout responsivo para celular e computador.
- Confissões salvas no `localStorage` do navegador.

## Importante: versão demonstrativa
Esta é uma versão frontend. As publicações ficam somente no navegador e dispositivo em que foram criadas. Não existe banco de dados, sincronização entre visitantes, autenticação ou moderação real. As denúncias também não são enviadas a ninguém. Para virar uma comunidade pública, será necessário conectar um backend (por exemplo, Supabase ou Firebase), implementar moderação, limites contra spam e regras de segurança.

## Personalização
Edite as cores no começo de `style.css` (variáveis dentro de `:root`). As confissões iniciais de demonstração ficam em `starterPosts`, no arquivo `app.js`.
