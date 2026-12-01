# Vanessa Barreto — joalheria contemporânea

Site estático demonstrativo em HTML, CSS e JavaScript. Não requer framework, banco de dados, PHP ou etapa de compilação; pode ser publicado em hospedagem compartilhada.

## Páginas

- `index.html`: Home e peças em destaque.
- `colecao.html`: catálogo de oito peças com filtros por categoria.
- `produto.html`: detalhe carregado pelo parâmetro `?produto=slug`.
- `sobre.html`: proposta da marca e princípios da curadoria.
- `contato.html`: pontos de contato configuráveis.

## Configuração antes de publicar

1. Em `catalog.js`, substitua `window.VB_CONFIG.whatsapp` pelo número de WhatsApp em formato internacional, somente dígitos, com código do país e DDD. Exemplo de formato: `5511999999999`.
2. Preencha `window.VB_CONFIG.instagram` com o endereço completo do perfil.
3. Atualize os produtos em `window.VB_CATALOG`: nomes, categorias, materiais, acabamentos, descrições, preços e caminhos das fotos.
4. Confirme composição, medidas, disponibilidade e preço de cada peça com Vanessa.
5. Substitua as imagens demonstrativas em `assets/` pelas fotografias finais da marca, mantendo os caminhos definidos no catálogo.

Sem os contatos configurados, os links de WhatsApp e Instagram permanecem desativados para evitar encaminhar visitantes a destinos incorretos.

## Publicação na HostGator

Envie **o conteúdo desta pasta**, preservando a estrutura e a pasta `assets`, para a raiz pública configurada para o domínio. A Home usa `index.html`; confirme que o domínio aponta para essa pasta e que os arquivos `.html`, `.css`, `.js` e `.jpg` são servidos. Nenhum processo de servidor próprio é necessário para a publicação.

## Estrutura

- `catalog.js`: conteúdo demonstrativo e configuração de contato.
- `site.js`: menu mobile, filtros, cartões, galeria e links de contato.
- `styles.css`: identidade visual responsiva e estilos acessíveis.
- `assets/`: imagens editoriais compactadas em JPEG.

Nomes, preços, composição e imagens atuais são apenas demonstrativos; confirme-os e substitua-os antes de usar o site comercialmente.
