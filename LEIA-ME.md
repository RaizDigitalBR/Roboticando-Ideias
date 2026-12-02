# Site Roboticando Ideias

Site estático (HTML + CSS + JS puro). Não precisa de servidor nem banco de dados.

## Estrutura

- `index.html` – página inicial com os cards dos projetos
- `projeto.html` – página de um projeto (abre com `projeto.html?p=ID`)
- `js/projetos.js` – **o único arquivo que você edita no dia a dia**: links das redes e a lista de projetos
- `codigos/` – os arquivos `.ino` de cada projeto
- `img/logo.png` – coloque aqui a logo do canal (quadrada). Sem ela, o site só esconde a imagem.

## Publicar grátis no GitHub Pages

1. Crie um repositório público no GitHub (ex.: `roboticando-ideias`).
2. Suba todos os arquivos desta pasta (arrastando no site do GitHub já funciona).
3. Settings → Pages → Source: "Deploy from a branch" → branch `main`, pasta `/ (root)` → Save.
4. Em 1-2 minutos o site fica em `https://SEU-USUARIO.github.io/roboticando-ideias/`.
5. Coloque esse link na bio das redes.

**Teste local:** abrir o `index.html` direto com dois cliques funciona, mas o código não carrega (o navegador bloqueia ler arquivo local). Pra testar igual ao site no ar: na pasta, rode `python -m http.server` e abra `http://localhost:8000`.

## Adicionar um projeto novo

1. Coloque o `.ino` dentro de `codigos/`.
2. Em `js/projetos.js`, copie um bloco `{ ... }` inteiro, cole no fim da lista `PROJETOS` e troque os dados.
3. Suba os dois arquivos de novo pro GitHub.

## Links de afiliado

- Cadastre-se no programa de afiliados (Shopee Afiliados ou Mercado Livre Afiliados) e gere o link de cada peça por lá.
- Cole o link no campo `link` da peça. Peça sem link mostra "link em breve".
- O aviso de afiliado já está no rodapé e embaixo das peças. Não tire.

## Regras do site

- Nada de cidade, endereço, nome completo ou telefone. "Feito na roça" pode.
- Projeto que ainda não foi montado e testado não entra aqui com ligação e código.

---

## Ideias para o futuro (não fazer agora)

Área de membros. Só faz sentido quando o canal tiver público grande **e** gente pedindo mais do que o código grátis. Validar antes se alguém pagaria.

- [ ] Montador de circuito fácil pra celular (antes de construir: ver se embutir o Wokwi resolve)
- [ ] (anote aqui as próximas ideias da área de membros)
