# SEMAX Engenharia — publicação na Vercel

Site estático com HTML, CSS, JavaScript, imagens e logos locais. Não requer instalação de dependências nem compilação.

## Publicar pelo painel
1. Extraia este ZIP.
2. Envie o conteúdo extraído para a raiz de um repositório GitHub, GitLab ou Bitbucket.
3. Na Vercel, escolha Add New → Project e importe o repositório.
4. Use Framework Preset: Other, Root Directory: raiz do repositório, Build Command: vazio e Output Directory: ponto (.).
5. Clique em Deploy. O vercel.json já contém a configuração estática.

## Alternativa pelo terminal
Com Node.js instalado, abra a pasta extraída e execute:

```sh
npx vercel --prod
```

Siga as instruções da Vercel para entrar na conta e criar o projeto.

## Observações
- O HTML, as três folhas CSS, o JavaScript, o favicon e todos os arquivos de assets/ foram preservados da versão exportada.
- As fontes Manrope e Source Serif 4 são carregadas pelo Google Fonts e precisam de internet; há fontes alternativas no CSS.
- O contato atual é um link de telefone, sem formulário ou servidor de envio.
- Ao definir o domínio definitivo, atualize o meta og:url no index.html, atualmente apontando para o endereço original no ChatGPT Sites.
