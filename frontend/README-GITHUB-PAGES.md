# Deploy do frontend no GitHub Pages

Este diretório (`frontend/`) está pronto para ser publicado no GitHub Pages como um site estático. As chamadas à API foram centralizadas via `js/config.js` para que você possa apontar o frontend para qualquer backend público (com CORS habilitado).

## Como publicar

Opção A — Branch `gh-pages` (recomendado):
1. Crie a branch de publicação contendo apenas o conteúdo de `frontend/`:
   ```powershell
   git checkout -B gh-pages
   git rm -rf . ; git checkout main -- frontend ; git mv frontend/* . ; git commit -m "Publish frontend to gh-pages" ; git push -f origin gh-pages
   ```
   Observação: o comando acima substitui o conteúdo da branch atual para conter só os arquivos do `frontend/`. Execute na raiz do repositório.
2. No GitHub, vá em Settings → Pages → "Build and deployment" → Source: `Deploy from a branch` → Branch: `gh-pages` / Folder: `/ (root)`.

Opção B — Subpasta `/docs` na branch `main`:
1. Mova o conteúdo de `frontend/` para `docs/` (ou crie uma cópia):
   ```powershell
   robocopy .\frontend .\docs /E
   git add docs
   git commit -m "Add frontend to docs for GitHub Pages"
   git push
   ```
2. No GitHub, vá em Settings → Pages → Source: `Deploy from a branch` → Branch: `main` / Folder: `/docs`.

Após publicar, sua homepage ficará em:
```
https://<seu-usuario>.github.io/<seu-repo>/index.html
```
As páginas internas ficam em `pages/...`, por exemplo:
```
https://<seu-usuario>.github.io/<seu-repo>/pages/dashboard.html
```

## Configurando o backend (API Base)
O arquivo `js/config.js` define `window.API_BASE` da seguinte forma:
- `?api=...` na URL tem prioridade, ex.: `.../pages/dashboard.html?api=https://meu-backend.com`;
- se não houver `api` na URL, usa `localStorage.API_BASE`;
- caso não haja override, usa `https://finance.astraflow.io` como padrão.

Para ajustar via console do navegador:
```js
localStorage.setItem('API_BASE', 'https://meu-backend.com');
location.reload();
```

## Requisitos de CORS no backend
O backend precisa permitir CORS para a origem do seu GitHub Pages, por exemplo:
```
https://<seu-usuario>.github.io
```
Se usar Django com `django-cors-headers`, garanta algo como:
```python
CORS_ALLOWED_ORIGINS = [
    "https://<seu-usuario>.github.io",
]
```

## Observações
- Todos os assets (CSS/JS/imagens) usam caminhos relativos, então funcionam debaixo de qualquer subcaminho do GitHub Pages.
- O `config.js` também reescreve automaticamente qualquer `fetch()` que use o domínio antigo `https://finance.astraflow.io` ou caminhos absolutos que comecem com `/`.
- Se você trocar o domínio do backend, não precisa editar os HTMLs: basta passar `?api=...` na URL ou definir no `localStorage`.
