# Documento de Alterações — Frontend PambalaTech

Este documento descreve as alterações implementadas no projeto **Frontend_Pambalatech** (Nuxt 4 + Vuetify 3 + Tailwind CSS), bem como a função das principais tags e componentes utilizados.

As alterações abrangeram:

1. Responsividade das páginas públicas e dos dashboards (administrador e vendedor).
2. Correção de links e rotas dos menus.
3. Separação de utilizadores por tipo: visitante, comprador, vendedor e administrador.
4. Redirecionamento para o login em ações de compra.
5. Página inicial adaptada ao tipo de utilizador.
6. Opção “Novo produto” para vendedores.
7. Substituição das opções “Mais vendidos” e “Recomendações” por categorias de produtos nos menus.
8. Ajuste das imagens da logo.
9. Validação final com `npm run build`.

---

## 1. Tipos de utilizador e autenticação

### 1.1 Composable `app/composables/useAuth.js`

Foi criado o composable `useAuth()`, responsável por centralizar toda a lógica de sessão e permissões.

**Estado e persistência:**

- `user`: objeto do utilizador guardado no cookie `pambala_user` (JSON), com validade de 7 dias, contendo `id`, `name`, `email` e `role`.
- `pending`: estado temporário (`useState`) usado entre o login/registo e a validação do código de acesso.
- `isAuthenticated`: indica se existe um utilizador com `role` definido.
- `role`: devolve o tipo do utilizador (`comprador`, `vendedor`, `admin`) ou `guest` quando não existe sessão.
- `isBuyer`, `isSeller`, `isAdmin`: atalhos booleanos para verificar o tipo de utilizador.
- `homeByRole`: página inicial correspondente ao tipo de utilizador:
  - Comprador → `/LandingPage`
  - Vendedor → `/LandingPageSeller`
  - Administrador → `/dashboards/admin/AdminPage`

**Funções:**

- `normalizeRole(value)`: normaliza valores como `seller`, `vendedor`, `admin` ou `administrador`.
- `roleFromEmail(email)`: regra demonstrativa para o login por email:
  - contém `admin` → `admin`
  - contém `vendedor` ou `seller` → `vendedor`
  - restantes → `comprador`
- `login({ name, email, role })`: cria a sessão do utilizador e limpa o estado pendente.
- `logout()`: remove o cookie de sessão e limpa o estado pendente.
- `setPendingAuth(data)`: guarda temporariamente os dados do login/registo antes da verificação do código.
- `redirectToLogin(redirectPath)`: envia o utilizador para `/Login`, preservando o caminho de retorno em `?redirect=...`.
- `buy()`: verifica se o utilizador está autenticado antes de permitir uma compra.

### 1.2 Middleware global `app/middleware/auth.global.ts`

O middleware global interceta a navegação e aplica as seguintes regras:

| Rota | Acesso permitido |
| --- | --- |
| `/LandingPage` | Apenas comprador autenticado |
| `/LandingPageSeller` | Apenas vendedor autenticado |
| `/dashboards/vendedor/*` | Apenas vendedor autenticado |
| `/dashboards/admin/*` | Apenas administrador autenticado |
| `/Profile`, `/Settings`, `/Orders` | Qualquer utilizador autenticado |
| `/Login`, `/accessCode` | Sempre acessíveis |

- Utilizadores não autenticados são redirecionados para `/Login?redirect=...`.
- Utilizadores autenticados que tentem aceder à área de outro tipo são redirecionados para `homeByRole`.

### 1.3 Login e código de acesso

- `app/pages/Login.vue`:
  - Campos com `v-model` para email, palavra-passe e dados de registo.
  - `submitLogin()` associa o tipo de utilizador a partir do email e envia para `/accessCode`.
  - `submitRegister()` usa o select “Usuario” (`Vendedor` / `Comprador`) para definir o tipo de utilizador.
  - O caminho de retorno (`?redirect=...`) é preservado durante o processo.
- `app/pages/accessCode.vue`:
  - Continua a validar o código demonstrativo `123456`.
  - Quando o código é aceite, chama `login()` com os dados pendentes.
  - Redireciona para o caminho de retorno ou para `homeByRole` após uma pequena pausa.
  - O temporizador é limpo em `onBeforeUnmount` e ao reenviar o código.

---

## 2. Menus por tipo de utilizador

### 2.1 Componente `components/menu/AppMenu.vue`

Componente criado para escolher automaticamente o menu consoante o estado da sessão:

- `isSeller` → `<MenuVendedor />`
- autenticado (comprador/admin) → `<MenuUser />`
- visitante → `<Menu />`

Todas as páginas públicas/clientes passaram a usar `<AppMenu />` em vez de importarem diretamente `Menu`, `MenuUser` ou `MenuVendedor`.

### 2.2 Componentes de menu

- `components/menu/Menu.vue`
  - Menu do visitante não autenticado.
  - Pesquisa, links públicos, botões de login/registo, dropdown “Produtos” com categorias e drawer mobile.
  - Logo atualizada para a versão clara (`logo_pambalatech_fundo_preto.png`) e contentor arredondado com `contain`.
- `components/menu/MenuUser.vue`
  - Menu do comprador/autenticado.
  - Dropdown “Produtos” com categorias.
  - “Terminar sessão” limpa a sessão através de `logout()` e volta para `/`.
- `components/menu/MenuVendedor.vue`
  - Menu do vendedor.
  - Links para painel do vendedor, perfil, definições, pedidos e **“Novo produto”**.
  - “Novo produto” aponta para `/dashboards/vendedor/Product?novo=1`.
  - Dropdown “Produtos” com categorias e logout funcional.
  - Menu mobile em drawer com pesquisa e itens de navegação.
- `components/menu/NavBar.vue`
  - Barra de navegação alternativa ajustada para usar a logo transparente correta e sem contentor circular/cinzento.
- `components/menu/SideBar.vue`
  - Sidebar dos dashboards de administrador/vendedor.
  - Drawer permanente em desktop, temporário com hambúrguer em ecrãs `lgAndDown`, modo rail colapsável e navegação por tipo de utilizador.

---

## 3. Categorias nos menus e catálogo

### 3.1 Utilitário `app/utils/categories.ts`

Define as categorias oficiais usadas nos menus e no catálogo:

| Categoria | Ícone |
| --- | --- |
| Computadores | `mdi-laptop` |
| Telemóveis | `mdi-cellphone` |
| Smartwatches | `mdi-watch` |
| Jogos | `mdi-gamepad-variant` |
| Smart Home | `mdi-home-automation` |
| Acessórios | `mdi-headphones` |

Também exporta `productCategoryNames`, usado pelo filtro de categorias do catálogo.

### 3.2 Substituição nos menus

Em `Menu.vue`, `MenuUser.vue` e `MenuVendedor.vue`:

- “Mais vendidos” e “Recomendações” foram removidos do dropdown “Produtos”.
- Cada categoria é apresentada com `v-list-item`, ícone e `v-for`.
- O link de cada categoria é `{ path: '/Catalogue', query: { category: <nome> } }`.

### 3.3 Página `app/pages/Catalogue.vue`

- Passou a ler `route.query.category` através de `watch` para preencher o filtro `category`.
- Continua a suportar `route.query.search`.
- O filtro usa `productCategoryNames` como lista de categorias.

---

## 4. Produtos por tipo de utilizador e botões de compra

### 4.1 Utilitário `app/utils/products.ts`

Contém dados demonstrativos de produtos com `sellerId` e `sellerName`, além da função `getHomeProducts(role, userId)`:

- Comprador → produtos publicados por vendedores.
- Vendedor → produtos publicados por si e por outros vendedores, com os seus produtos primeiro.
- Visitante → lista de produtos publicados (a landing pública continua acessível via `/`).

### 4.2 Página inicial

- `app/pages/LandingPage.vue` (comprador)
  - Usa `<AppMenu />` e `Popular`.
  - Botão “Comprar” do herói verifica autenticação e redireciona para `/Login` quando necessário; autenticado segue para `/Catalogue`.
- `app/pages/LandingPageSeller.vue` (vendedor)
  - Usa `<AppMenu />` e `Popular`.
  - Botão “Comprar” com a mesma verificação de autenticação.
  - Adicionado botão **“Novo produto”** junto ao botão “Comprar”, ligado a `/dashboards/vendedor/Product?novo=1`.
- `app/pages/index.vue` (página pública)
  - Botões “Comprar” do herói e dos cartões verificam sessão.
- `components/card/Popular.vue`
  - Lista de produtos passa a ser calculada com `getHomeProducts(role, user.id)`.
  - Botão “Comprar” redireciona visitantes para `/Login`; autenticados recebem uma notificação (`v-snackbar`) de produto selecionado.
- `components/ProductCard.vue`
  - `addToCart()` verifica autenticação antes de selecionar o produto.
  - Visitantes são redirecionados para `/Login` com `?redirect=` do caminho atual.

### 4.3 Novo produto no dashboard do vendedor

- `app/pages/dashboards/vendedor/Product.vue`
  - Lê `route.query.novo`.
  - Quando `novo=1`, abre automaticamente o diálogo de criação (“Adicionar produto”).
  - Ao fechar o diálogo, remove o parâmetro `novo` da URL.
- A opção “Novo produto” está disponível no menu do vendedor e no botão da página inicial do vendedor.

---

## 5. Responsividade e correções de layout

### 5.1 Páginas públicas

Foram ajustadas para ecrãs pequenos, tablets e desktop:

- `LandingPage.vue`
- `LandingPageSeller.vue`
- `index.vue`
- `Catalogue.vue`
- `Login.vue`
- `Services.vue`
- `About.vue`
- `Auctions.vue`
- `Orders.vue`
- `Profile.vue`
- `Settings.vue`
- `product/mostSeller.vue`
- `product/recommendations.vue`

Principais medidas:

- Margens, alturas e paddings fixos substituídos por `clamp()` e classes utilitárias responsivas.
- Grelhas `v-row`/`v-col` com breakpoints (`cols`, `sm`, `md`, `lg`).
- `flex-wrap` em formulários, cartões e linhas de botões.
- Drawers mobile limitados a `85vw`.
- Abas com `show-arrows`.
- Tabelas com scroll horizontal em ecrãs pequenos.
- Cards e imagens com dimensões fluidas.

### 5.2 Cards e componentes visuais

- `components/card/Popular.vue`: grelha responsiva por breakpoints e `v-snackbar` para feedback.
- `components/card/avaliacoes.vue`: ajustes de responsividade.
- `components/ProductCard.vue`: `formatPrice` robusta para preços em string (ex.: `250.000 Kz`), além do bloqueio de compra sem sessão.
- `components/footer.vue`: rodapé responsivo com logo ajustada.

### 5.3 Dashboards

- `components/AdminLayout.vue`:
  - Espaçamento responsivo (`pa-3 pa-sm-5 pa-md-6`).
  - `:deep(.page-header)` com `flex-wrap`.
  - Títulos com `clamp()`.
  - Tabelas com scroll horizontal.
- `components/menu/SideBar.vue`:
  - Drawer permanente/temporário conforme o ecrã.
  - Modo rail colapsável.
  - Rotas corrigidas para administrador/vendedor.
- Páginas de dashboard ajustadas:
  - Administrador: `AdminPage.vue`, `Admins.vue`, `Products.vue`, `Publishes.vue`, `Users.vue`, `Exchanges.vue`, `Settings.vue`.
  - Vendedor: `VendedorDashboard.vue`, `Product.vue`, `Order.vue`, `Customer.vue`, `Sells.vue`, `Settings.vue`.

---

## 6. Correção de links e rotas

Foram confirmadas e corrigidas ligações em:

- `components/menu/Menu.vue`
- `components/menu/MenuUser.vue`
- `components/menu/MenuVendedor.vue`
- `app/pages/Orders.vue`
- `app/pages/About.vue`
- `app/pages/Catalogue.vue`
- `components/footer.vue`

Rotas reais usadas no projeto (sensíveis a maiúsculas/minúsculas):

- `/`
- `/About`
- `/Auctions`
- `/Catalogue`
- `/LandingPage`
- `/LandingPageSeller`
- `/Login`
- `/Orders`
- `/Profile`
- `/Services`
- `/Settings`
- `/product/mostSeller`
- `/product/recommendations`
- `/dashboards/admin/*`
- `/dashboards/vendedor/*`

Componentes `Menu`/`Footer` foram adicionados às páginas públicas que não os tinham (`About.vue`, `Auctions.vue`, `Services.vue`, `Orders.vue`, `Profile.vue`, `Settings.vue`, `product/mostSeller.vue`, `product/recommendations.vue`), envolvidas em `<v-app>`/`<v-main>`.

---

## 7. Ajuste das imagens da logo

- Foram usadas as versões PNG transparentes:
  - `public/img/logo_pambalatech_fundo_preto.png` → versão clara para fundos escuros (menus, app bars e drawer mobile).
  - `public/img/logo_pambalatech_fundo_branco.png` → versão escura para fundos claros (footer e cartão do login).
- Removidas as referências ao antigo `pambalaPreto.jpeg`.
- `cover` foi substituído pelo comportamento `contain` do `v-img`, evitando cortes da logo.
- Contentores circulares (`border-radius: 50%`) foram alterados para cantos arredondados (`border-radius: 12px`) com padding, preservando a logo completa.
- No login, o `.logo-container` voltou ao espaçamento vertical original (`padding: 180px 0`) em desktop, mantendo o ajuste para mobile.

---

## 8. Explicação das tags utilizadas

As tags abaixo aparecem nos ficheiros Vue do projeto. Em Vue/Nuxt, tags em PascalCase (ex.: `<AppMenu />`) representam componentes; tags em kebab-case (ex.: `<v-card>`) são componentes Vuetify ou elementos HTML nativos.

### 8.1 Tags estruturais do Vue/Nuxt

| Tag | Função |
| --- | --- |
| `<template>` | Secção de HTML/estrutura visual do componente Vue. |
| `<script setup>` | Bloco de lógica do componente (estado, funções, imports e composables). |
| `<style scoped>` | CSS aplicado apenas ao componente atual. |
| `<NuxtLink>` | Link interno do Nuxt com navegação client-side (SPA) e pré-carregamento. |
| `<slot>` / `<template #nome>` | Pontos de inserção de conteúdo ou slots nomeados (ex.: `#activator`, `#placeholder`, `#error`). |

### 8.2 Diretivas e sintaxe Vue

| Sintaxe | Função |
| --- | --- |
| `v-model` | Ligação bidirecional entre um input/componente e uma variável reativa. |
| `v-if` / `v-else-if` / `v-else` | Renderização condicional de elementos. |
| `v-for` | Repetição de elementos com base numa lista. |
| `:key` | Identificador único para otimizar listas renderizadas com `v-for`. |
| `:prop="valor"` / `v-bind` | Passagem dinâmica de propriedades/atributos. |
| `@click`, `@input`, `@update:model-value` | Escuta de eventos e execução de funções. |
| `{{ expressão }}` | Interpolação de texto no template. |
| `:deep(selector)` | Seletor CSS que penetra no DOM de componentes filhos (usado em estilos scoped). |
| `ref()`, `computed()`, `watch()` | APIs de reatividade do Vue para estado, valores derivados e observação de mudanças. |

### 8.3 Tags de layout Vuetify

| Tag | Função no projeto |
| --- | --- |
| `<v-app>` | Contentor raiz da aplicação Vuetify; necessário para gerir layout, tema e componentes de navegação. |
| `<v-app-bar>` | Barra superior fixa (navbar) com logótipo, menu, pesquisa e botões de sessão. |
| `<v-app-bar-nav-icon>` | Botão hambúrguer para abrir/fechar o drawer de navegação em mobile. |
| `<v-main>` | Área principal de conteúdo, ajustada automaticamente à app bar e ao drawer. |
| `<v-navigation-drawer>` | Painel lateral de navegação (menus mobile e sidebar dos dashboards); pode ser permanente, temporário ou rail. |
| `<v-container>` | Contentor central com largura máxima e espaçamento lateral. |
| `<v-row>` / `<v-col>` | Sistema de grelha responsiva de 12 colunas com breakpoints (`cols`, `sm`, `md`, `lg`). |
| `<v-spacer>` | Espaço flexível que empurra os elementos vizinhos para os extremos. |
| `<v-footer>` | Rodapé da aplicação. |
| `<v-divider>` | Linha horizontal/vertical de separação visual. |

### 8.4 Componentes Vuetify de conteúdo e navegação

| Tag | Função no projeto |
| --- | --- |
| `<v-card>` | Contentor visual com sombra/borda para blocos, produtos, formulários e painéis. |
| `<v-card-title>` | Título de um cartão. |
| `<v-card-subtitle>` | Subtítulo/descrição secundária de um cartão. |
| `<v-card-text>` | Corpo de texto/conteúdo de um cartão. |
| `<v-card-actions>` | Área de botões e ações no rodapé de um cartão. |
| `<v-img>` | Imagem responsiva com suporte a `cover`/`contain`, `aspect-ratio`, placeholder e erro. |
| `<v-icon>` | Ícone da biblioteca Material Design Icons (`mdi-*`). |
| `<v-avatar>` | Contentor circular/arredondado para foto de perfil ou logótipo. |
| `<v-chip>` | Pequena etiqueta visual (estado do produto, tipo de utilizador, condições). |
| `<v-btn>` | Botão com variantes (`flat`, `outlined`, `text`, `icon`) e navegação/evento. |
| `<v-hover>` | Deteta hover do rato para animar cartões de produto. |
| `<v-snackbar>` | Notificação temporária no fundo do ecrã (ex.: produto selecionado). |
| `<v-dialog>` | Janela modal para detalhes de produto e formulários de criação/edição. |
| `<v-alert>` | Mensagem de aviso/erro/sucesso. |
| `<v-progress-circular>` | Indicador de carregamento (ex.: placeholder de imagem). |
| `<v-list>` | Lista vertical de itens de menu ou categorias. |
| `<v-list-item>` | Item individual de uma lista, com título, ícone e navegação. |
| `<v-list-group>` | Grupo expansível de itens num menu/sidebar. |
| `<v-menu>` | Menu flutuante/dropdown acionado por um elemento (ex.: “Produtos”, perfil). |
| `<v-toolbar>` / `<v-toolbar-title>` | Barra de ferramentas e título em secções/páginas. |
| `<v-tabs>` / `<v-tab>` | Separadores para alternar entre conteúdos. |
| `<v-window>` / `<v-window-item>` | Contentores de painéis alternáveis (ex.: passos do login e separadores). |

### 8.5 Formulários e dados

| Tag | Função no projeto |
| --- | --- |
| `<v-text-field>` | Campo de texto/senha/email/pesquisa com label, ícones e validação visual. |
| `<v-select>` | Lista suspensa de opções (ex.: tipo de utilizador). |
| `<v-checkbox>` | Caixa de seleção (ex.: “Lembre-me”). |
| `<v-switch>` | Interruptor booleano de definições. |
| `<v-textarea>` | Campo de texto longo para descrições. |
| `<v-file-input>` | Seleção de ficheiros (ex.: imagem de produto). |
| `<v-form>` | Agrupamento e validação de campos de formulário. |
| `<v-table>` | Tabela simples de dados. |
| `<v-data-table>` | Tabela de dados com cabeçalhos, paginação/ordenação e scroll. |

### 8.6 Tags HTML nativas

- `<div>`, `<span>`: contentores genéricos de layout/texto.
- `<h1>`–`<h6>`: títulos e subtítulos.
- `<p>`: parágrafos de texto.
- `<nav>`: região de navegação (usada na `SideBar`).
- `<img>`: imagem nativa (quando aplicável).

---

## 9. Explicação dos componentes do projeto

### 9.1 Componentes personalizados

| Componente | Ficheiro | Responsabilidade |
| --- | --- | --- |
| `AppMenu` | `components/menu/AppMenu.vue` | Escolhe o menu correto consoante o tipo de utilizador autenticado (visitante, comprador ou vendedor). |
| `Menu` | `components/menu/Menu.vue` | Menu público para visitantes: navegação, pesquisa, categorias, login/registo e drawer mobile. |
| `MenuUser` | `components/menu/MenuUser.vue` | Menu do comprador: navegação, categorias, perfil, pedidos, definições e logout. |
| `MenuVendedor` | `components/menu/MenuVendedor.vue` | Menu do vendedor: navegação, categorias, painel, perfil, pedidos, “Novo produto” e logout. |
| `SideBar` | `components/menu/SideBar.vue` | Sidebar dos dashboards com navegação por role, modo rail, pesquisa e resposta mobile. |
| `NavBar` | `components/menu/NavBar.vue` | Barra de navegação alternativa com pesquisa, notificações e saída. |
| `AdminLayout` | `components/AdminLayout.vue` | Layout comum das páginas de administração, com cabeçalho, espaçamento responsivo e tabelas com scroll. |
| `ProductCard` | `components/ProductCard.vue` | Cartão de produto com imagem, condição, favorito, preço formatado, detalhes e ação de compra protegida por autenticação. |
| `Popular` | `components/card/Popular.vue` | Lista/cartões de produtos populares por categoria, adaptada ao role do utilizador e com compra protegida. |
| `Avaliacoes` | `components/card/avaliacoes.vue` | Secção de avaliações/testemunhos usada nas páginas iniciais. |
| `Footer` | `components/footer.vue` | Rodapé com logótipo, categorias, redes sociais com logótipos oficiais e newsletter. |
| `SocialIcon` | `components/SocialIcon.vue` | Renderiza os logótipos oficiais (SVG) de Google, Facebook, Instagram e WhatsApp, usado no footer e no login. |
| `AppMenu` (importação) | — | Todos os menus são importados explicitamente onde são usados (`Menu.vue`, `MenuUser.vue`, `MenuVendedor.vue`). |

### 9.2 Componentes/composables de suporte

| Ficheiro | Tipo | Responsabilidade |
| --- | --- | --- |
| `app/composables/useAuth.js` | Composable | Estado de sessão, login/logout, deteção de role e redirecionamentos. |
| `app/middleware/auth.global.ts` | Middleware de rota | Proteção de rotas por autenticação e tipo de utilizador. |
| `app/utils/categories.ts` | Utilitário | Lista de categorias e ícones partilhados pelos menus e catálogo. |
| `app/utils/products.ts` | Utilitário | Produtos demonstrativos com vendedor e filtragem/ordenação por role. |

### 9.3 Páginas alteradas

| Página | Alterações principais |
| --- | --- |
| `app/pages/Login.vue` | Ligação dos campos com `v-model`, login/registo com envio para `/accessCode`, tipo de utilizador, logo ajustada e posição original restaurada. |
| `app/pages/accessCode.vue` | Validação do código, criação de sessão via `useAuth` e redirecionamento por role/redirect. |
| `app/pages/LandingPage.vue` | Página inicial do comprador, menu por role, compra protegida e produtos de vendedores. |
| `app/pages/LandingPageSeller.vue` | Página inicial do vendedor, produtos próprios + de outros vendedores, compra protegida e botão “Novo produto”. |
| `app/pages/index.vue` | Página pública responsiva, botões de compra protegidos e menu dinâmico. |
| `app/pages/Catalogue.vue` | Leitura de `search` e `category` da URL e filtro por categorias. |
| `app/pages/About.vue`, `Auctions.vue`, `Services.vue`, `Orders.vue`, `Profile.vue`, `Settings.vue` | Menu dinâmico, footer, responsividade e proteção de rotas. |
| `app/pages/product/mostSeller.vue`, `recommendations.vue` | Menu/footer adicionados, responsividade e correção de imports. |
| `app/pages/dashboards/...` | Layout responsivo, tabelas com scroll e navegação por role. |
| `layout/default.vue` | Ajustes de estrutura/estilo do layout global. |

---

## 10. Validação

- `npm run build` executado com sucesso após as alterações.
- Verificações manuais em servidor de produção:
  - `/` → 200
  - `/LandingPage` sem sessão → redireciona para `/Login`
  - `/LandingPage` com sessão de comprador → 200
  - `/LandingPageSeller` com sessão de vendedor → 200
  - `/LandingPageSeller` com sessão de comprador → redireciona para a página inicial do comprador
  - `/Catalogue?category=Telemóveis` → 200
- Os avisos de build (`tailwindcss/nesting` e `PLUGIN_TIMINGS`) são pré-existentes e não impedem a compilação.

---

## 11. Como testar o fluxo de autenticação

1. Aceder a `/Login`.
2. Introduzir um email:
   - `comprador@teste.com` → comprador
   - `vendedor@teste.com` → vendedor
   - `admin@teste.com` → administrador
3. Clicar em “Entrar” e introduzir o código `123456` em `/accessCode`.
4. Confirmar o redirecionamento para a página inicial respetiva e o menu apresentado.
5. Clicar em “Terminar sessão” para limpar a sessão e voltar ao menu público.
