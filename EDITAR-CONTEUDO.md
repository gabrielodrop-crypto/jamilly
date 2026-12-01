# Como editar o conteúdo do site

O conteúdo editorial, os destinos dos botões, os canais, as legendas e os dados institucionais ficam centralizados em `src/content/site.ts`. As páginas importam esse arquivo; não é necessário procurar textos em cada componente.

## Textos, ofertas e fotos

- Edite títulos, descrições, navegação e chamadas em `siteContent`.
- As ofertas estão em `siteContent.offers`. A ordem do array define a ordem no hub e os campos `priority` e `featured` registram a prioridade editorial.
- O preço permanece intencionalmente desligado: mantenha `price.enabled: false` e `price.value: null` até haver uma tabela aprovada.
- As imagens estão em `imageLibrary`, com nome original, URL de origem, texto alternativo e dimensões. Ao trocar uma foto, atualize também `alt`, `width`, `height` e a legenda relacionada.
- Os registros de grupo, a imagem histórica coletiva e a foto com criança estão sinalizados com comentários de autorização no código. Confirme a autorização de todas as pessoas retratadas e do responsável antes de publicar essas imagens.
- `IMG_1228.jpeg` e `IMG_1250.jpeg` pertencem somente à seção histórica de `/sobre`. `IMG_1197.jpeg` pertence à seção de maternidade.

## Links e canais

- Em cada chamada, preencha `href` com a URL externa confirmada. Enquanto estiver vazio, o site usa o destino interno `fallback` quando houver; assim a pessoa ainda chega ao contato sem ser enviada a um endereço inventado.
- O link do Workshop, o WhatsApp da central e o grupo da Comunidade Empower continuam pendentes de confirmação.
- O Energy Flow e a Imersão usam os endereços oficiais consultados em 5 de novembro de 2026. Confira-os novamente antes de publicar.
- Os perfis de YouTube, TikTok e Spotify ainda não têm URLs cadastradas. A grafia `@eneergyfloow` também precisa ser confirmada antes de ativar o perfil.
- O rodapé mostra razão social, CNPJ e cidade/UF como campos pendentes. Atualize `siteContent.footer.companyData` apenas com dados confirmados.

## Domínio e SEO

Configure uma única variável de ambiente no projeto: `VITE_SITE_URL`, com o domínio canônico confirmado e sem barra final. Essa variável alimenta canonical, Open Graph, JSON-LD, `robots.txt` e `sitemap.xml`. Sem ela, o build mantém o domínio reservado `dominio-a-confirmar.example`; não publique assim.

Os títulos e descrições por rota estão em `siteContent.seo`. A imagem de abertura é usada como imagem social Open Graph/Twitter. Os metadados de cada rota também são atualizados por `react-helmet-async`; o `index.html` contém o fallback estático da Home para crawlers sem execução de JavaScript.

## GTM, GA4 e Meta

- Configure `VITE_GTM_ID` com o ID confirmado do contêiner. O placeholder atual é `GTM-XXXXXXX`.
- Configure `VITE_GA4_ID` com o ID confirmado da propriedade. A tag GA4 deve ser criada dentro do contêiner GTM; o site não carrega gtag diretamente.
- O Meta Pixel deve ser instalado pelo GTM, sem código fixo no app.
- Configure `VITE_META_DOMAIN_VERIFICATION` com o código gerado no Meta Business Manager. O placeholder do `<head>` é `COLE_O_CODIGO_AQUI`.
- O `<noscript>` do GTM e a verificação da Meta são preenchidos no build a partir dessas variáveis.
- O Consent Mode v2 inicia com análise e publicidade negadas. A pessoa pode salvar preferências ou reabri-las no rodapé.

## Formulário e informações legais

- Para ativar o envio do contato, preencha `siteContent.contact.formEndpoint` com um endpoint validado, com política de segurança e retenção adequada. Enquanto estiver vazio, o formulário valida os campos, mas não envia nem armazena mensagens; a página informa isso à pessoa usuária.
- As três páginas legais são textos-base marcados para revisão jurídica. Revise controlador, bases legais, fornecedores, prazos e canal de privacidade antes de publicar.
