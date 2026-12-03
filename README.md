# IgnisMind

Protótipo de AVA adaptativo para o ensino superior EAD: transforma o material oficial da universidade no formato ideal para cada aluno (resumo em etapas, áudio, mapa visual, desafio prático), com acessibilidade (leitura de tela, alto contraste, tamanho de fonte, espaçamento, menos animações).

Projeto do programa Jovem Programador (Senac). Recriação em React do protótipo original feito no Lovable.

## Rodar localmente

```bash
npm install
npm run dev
```

## App no celular

- **PWA:** abrir o link publicado e tocar em "Instalar app" (Android) ou Compartilhar → "Adicionar à Tela de Início" (iPhone).
- **Android (APK):** página `baixar/` do site publicado.

Publicação automática no GitHub Pages a cada push na branch `main` (`.github/workflows/pages.yml`).

Ícones: `python scripts/gerar-icones.py public` (renderiza o logo 🔥 no Edge via Playwright).
