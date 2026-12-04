# PrismaFlow — Padrões de Arquitetura de UI, UX e Design System

Este documento define as diretrizes visuais, estruturais e de experiência do usuário (UX) adotadas na refatoração do sistema **PrismaFlow** (Gestão Óptica Integrada). Qualquer novo módulo, página, modal, drawer ou componente deve seguir rigorosamente estes padrões.

---

## 1. Stack Tecnológica e Regras Gerais

- **Core:** React + TypeScript + Material UI (MUI v6/v7) + React Hook Form + Lucide React (`lucide-react`).
- **Idioma da Interface:** Português (Brasil), com formatação numérica `pt-BR` (`tabular-nums` para valores financeiros e graus oftalmológicos).
- **Preservação de Regras de Negócio:** Refatorações visuais nunca devem quebrar controllers, hooks de comportamento (`use*Controller`, `use*Behavior`), validações (`use*Validation`) ou payloads da API.
- **Minimalismo Funcional:** Evitar sombras pesadas (`elevation={0}` por padrão), bordas grossas ou poluição visual. Usar bordas sutis (`1px solid divider`), espaçamentos respiráveis e contraste tipográfico claro.

---

## 2. Sistema de Temas e Paleta (`prismaTheme` & `prismaDarkTheme`)

### 2.1. Tipagem (`src/theme/mui.d.ts`)

- O `PaletteColor` estende escalas semânticas numéricas (`50`, `100`, `200`) para `primary`, `success`, `warning` e `error`.
- **Regra Crítica:** Nunca definir `MuiTypography.styleOverrides.root.color` globalmente no tema, pois isso sobrescreve props como `color="text.secondary"`, `color="primary.main"` e `color="error.main"`.

### 2.2. Modo Claro (`prismaTheme`)

- **Superfícies:** `background.default: "#f8fafc"` (Slate 50) e `background.paper: "#ffffff"` — cria separação natural entre o fundo da página e os cards/tabelas sem depender de sombras.
- **Marca (`primary`):** `main: "#2563eb"`, `dark: "#1d4ed8"`, `50: "#eff6ff"`, `200: "#bfdbfe"`.
- **Textos:** `text.primary: "#0f172a"` (Slate 900) e `text.secondary: "#475569"` (Slate 600).
- **Divisores e Bordas:** `divider: "#e2e8f0"`.

### 2.3. Modo Escuro (`prismaDarkTheme`)

- **Superfícies:** `background.default: "#0f172a"` (Slate 900) e `background.paper: "#1e293b"` (Slate 800).
- **Marca (`primary`):** `main: "#60a5fa"` (Blue 400 — garante alto contraste para textos, links e ícones sobre superfícies escuras) e `dark: "#2563eb"` (usado em botões `containedPrimary` com texto `#ffffff`).
- **Escalas Semânticas (`50`, `100`, `200`):** Usam valores RGBA translúcidos calibrados (ex.: `rgba(96, 165, 250, 0.14)`) em vez de cores pastel sólidas.
- **Textos:** `text.primary: "#f8fafc"` (Slate 50) e `text.secondary: "#cbd5e1"` (Slate 300).
- **Divisores e Bordas:** `divider: "#334155"`.

### 2.4. Padronização de Inputs e Botões

- `shape.borderRadius: 8`.
- Todos os `TextField`, `OutlinedInput`, `Select`, `Autocomplete` e `Button` de formulários, toolbars e diálogos devem usar `size="small"`.
- Botões nunca usam `textTransform: "uppercase"`; sempre texto normal (`fontWeight: 500` ou `600`).

---

## 3. Layout Principal e Navegação

### 3.1. Estrutura (`DashboardLayout`, `Header`, `Sidebar`)

- **Sidebar (`SIDEBAR_WIDTH = 256`):**
  - Incorpora diretamente a logo oficial no topo (`Toolbar` com `minHeight: 64px` e `borderBottom: "1px solid divider"`), alternando `/images/logo_prismaflow.webp` (light) e `/images/logo_prismaflow_dark.webp` (dark) com fallback textual.
  - Navegação com scroll independente (`overflowY: "auto"`).
- **Header (`position="sticky"`):**
  - Mesma altura da logo na sidebar (`minHeight: 64px`) com `borderBottom: "1px solid divider"` e fundo translúcido (`alpha(background.default, 0.85)` + `backdropFilter: "blur(8px)"`).
  - Exibe indicador sutil da filial ativa (`user.branchName`), botão de alternância de tema (`Sun`/`Moon` via `useThemeMode`) e avatar do usuário com menu de perfil.
- **Container Principal:** Deve ter `flexGrow: 1` e `minWidth: 0` para impedir que tabelas ou grids causem overflow horizontal.

### 3.2. Itens de Menu (`SidebarItem` & `SidebarSubItem`)

- Estilo pílula (`borderRadius: 1.5`) sem bordas laterais rígidas.
- Estado ativo destacado com `color: "primary.main"`, `fontWeight: 600` e fundo translúcido (`alpha(theme.palette.primary.main, 0.12)`).
- Submenus expandem automaticamente quando uma rota filha está ativa e aplicam destaque sutil (`alpha(..., 0.05)`) no item pai.
- Ícones do `lucide-react` devem ser semanticamente únicos (não repetir ícones genéricos como `List` em módulos distintos).

---

## 4. Componentes Globais Padronizados

### 4.1. `TopToolbar`

- **Esquerda:** Botão voltar (`ArrowLeft` dentro de `IconButton size="small"` com borda `1px solid divider`) + título da página (`variant="h5"`, `fontWeight={600}`).
- **Direita:** `Stack` responsivo com `flexWrap="wrap"` e `spacing={1}`, alinhando todos os controles em `size="small"`:
  1. Filtros customizados (`filters`)
  2. Campo de busca (`Search` à esquerda e botão `X` para limpar à direita)
  3. Ações em massa (`actionsExtra`, como exclusão múltipla)
  4. Botão `Atualizar` (`variant="outlined"`, ícone `RefreshCw`)
  5. Botão principal de criação (`variant="contained"`, ícone `Plus`)

### 4.2. `PFTable`

- **Sem coluna de ações individual (`PFRowActionsMenu` removido):** Visualização e edição ocorrem ao clicar na linha (`onRowClick`, que abre o Drawer), e exclusões múltiplas ocorrem via `selectable` + ação em massa na `TopToolbar`.
- **Prevenção de Overflow-X:** Usa `width: "100%"` e `tableLayout: "fixed"`, com `overflow: "hidden"`, `textOverflow: "ellipsis"`, `whiteSpace: "nowrap"` nas células e `title` nativo no hover para textos truncados.
- **Zebra Striping (Cores Alternadas):**
  - **Cuidado com `alpha(theme.palette.action.hover, ...)` no Dark Mode:** Como `action.hover` no tema escuro já é uma string `rgba(...)`, aplicar `alpha()` sobre ela sobrescreve o canal alfa e cria listras cinza-claro fortes.
  - **Padrão correto:** Verificar `theme.palette.mode === "dark"` e aplicar `"rgba(255, 255, 255, 0.025)"` no escuro e `"rgba(15, 23, 42, 0.025)"` no claro.
- **Responsividade Mobile (`xs`):** Renderiza lista de `Card`s (`variant="outlined"`) com grid interno de 2 colunas e truncamento (`noWrap`).

### 4.3. `ConfirmDialog`

- Cabeçalho com badge circular (`36x36`) semântico (`error.50` / `warning.50`) + ícone `AlertTriangle`, título `subtitle1` e botão fechar (`X`).
- Trava fechamento (`onClose` e botões) enquanto `loading` for `true`.
- Botões `size="small"` no rodapé (`Cancelar` outlined + ação principal `contained`).

---

## 5. Padrões de Visualização (Drawers e Modais de Detalhes)

- **Barra de Ações no Topo:** Botão `Editar` (e ações secundárias como `Ver receitas` ou `Imprimir Carnê`) alinhados à esquerda; botão `Remover` (`color="error"`, `variant="outlined"`) isolado à direita, seguido de `<Divider />`.
- **Cards de Métricas / Destaque:** Blocos com borda `1px solid divider`, `borderRadius: 1.5` e fundo `action.hover` ou `primary.50` (com borda `primary.200`) para informações prioritárias (ex.: telefone principal, saldo devedor, total da venda).
- **Seções de Dados:** Cabeçalhos de seção sempre em `variant="caption"`, `fontWeight={600}`, `color="text.secondary"`, `textTransform: "uppercase"`, `letterSpacing: 0.5`.
- **Pares Chave-Valor:** Dispostos em linhas horizontais (`justifyContent: "space-between"`) ou grids limpos, omitindo campos vazios/nulos.

---

## 6. Padrões Específicos de Domínio (Óptica & Financeiro)

### 6.1. Receitas Oftalmológicas (`PrescriptionModal`, `PrescriptionView`, `PrescriptionForm`)

- **Visualização (`PrescriptionView`):** Tabelas comparativas lado a lado (`Parâmetro | OD | OE`) separadas em dois cards: **Grau de Longe** e **Grau de Perto**, seguidos por cards de **Informações Gerais**.
- **Formulário (`PrescriptionForm` & `PrescriptionEyeFields`):**
  - **Matriz Clínica sem Abas:** Quando o tipo de lente exige Longe e Perto (Multifocal, Bifocal, Ocupacional), ambos os blocos são exibidos simultaneamente (Longe em cima, Perto embaixo) para evitar que o operador esqueça de conferir valores calculados.
  - **Linhas paralelas OD × OE:** Dentro de cada bloco, **OD (Olho Direito)** fica na linha superior com `Chip` azul (`primary`) e **OE (Olho Esquerdo)** logo abaixo com `Chip` neutro (`outlined`).
  - **Atalho:** Botão `"Copiar OD → OE"` no cabeçalho de cada bloco de visão.
- **Inputs Oftalmológicos (`OpticalMeasureAutocomplete` & `AxisInput`):**
  - Baseados em `Autocomplete` com `freeSolo` e `autoHighlight`: permitem tanto seleção na lista (com scroll inicial centralizado em `0,00` / `32,0` / `18,0`) quanto digitação direta via teclado com normalização automática ao sair do campo (`onBlur`):
    - `SphericalInput`: passos de `0,25` (`-40,00` a `+40,00`), sinal `+` explícito para positivos.
    - `CylindricalInput`: passos de `0,25` (`-10,00` a `0,00`), converte valores positivos digitados sem sinal para negativo.
    - `AdditionInput`: passos de `0,25` (`+0,00` a `+4,00`), sempre positivo.
    - `AxisInput`: inteiros de `0°` a `180°` com sufixo `°`.
    - `DnpInput` (`25,0` a `40,0` mm) e `OpticalCenterInput` (`14,0` a `40,0` mm): passos de `0,5`.
    - `PellicleInput`: passos de `0,25` (`0,00` a `4,00`).

### 6.2. Pagamentos e Parcelamento

- **Formas de Pagamento (`PaymentMethodsBuilder`):** Resumo superior em 3 indicadores (`Valor Total`, `Total Alocado`, `Restante / Troco`), seleção de formas em grid lado a lado e aviso visual quando a soma difere do total da venda.
- **Parcelas (`InstallmentsTable`, `PayInstallmentDialog`, `EditInstallmentDialog`):** Tabela com zebra striping, badges semânticos de status (`Paga`, `Vencida`, `Pendente`) e modais compactos de baixa e edição.
- **Impressão de Carnê (`CarnetPrintDialog`):** Preview fiel em proporção A4, suporte a upload/crop 16:9 da logo da ótica, toggle opcional de capa e layout otimizado para até 5 parcelas por folha A4.

### 6.3. Autenticação (`LoginPage`)

- Layout dividido (`split card` com `maxWidth: 840`, `borderRadius: 3`): painel institucional escuro à esquerda e formulário limpo à direita com botão de alternância de tema (`Sun`/`Moon`) no canto superior direito e modal padronizado de seleção de filial.
