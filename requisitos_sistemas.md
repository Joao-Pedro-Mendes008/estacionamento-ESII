# Levantamento de Requisitos - Controle de Estacionamento

## 1. Requisitos Funcionais

- **RF01 - Registro de entrada:** Permitir cadastrar a placa de um veículo que entra no estacionamento.
- **RF02 - Registro de saída:** Permitir registrar a saída de um veículo ativo, removendo-o da lista e liberando a vaga imediatamente.
- **RF03 - Painel de ocupação:** Exibir o total de vagas (50), vagas ocupadas, vagas livres e barra de progresso de ocupação.
- **RF04 - Horário e permanência:** Exibir o horário exato de entrada (`HH:MM:SS`) e o tempo decorrido de permanência em tempo real para cada veículo estacionado.
- **RF05 - Busca por placa:** Permitir filtrar em tempo real os veículos ativos no pátio pela placa digitada.
- **RF06 - Persistência local:** Salvar os dados no `localStorage` do navegador para manter os registros após recarregar a página.
- **RF07 - Limpeza do pátio:** Disponibilizar ação com confirmação para remover todos os registros ativos do pátio.

---

## 2. Requisitos Não Funcionais

- **RNF01 - Tecnologias:** Utilizar exclusivamente HTML5, CSS3 e JavaScript puro (Vanilla JS), sem dependências externas ou ferramentas de build.
- **RNF02 - Interface simples e responsiva:** Manter layout limpo e funcional em telas desktop e móveis.
- **RNF03 - Segurança na renderização:** Construir elementos dinâmicos da tabela via `document.createElement` e `textContent` para prevenir injeção de HTML/XSS.

---

## 3. Regras de Negócio

- **RN01 - Capacidade máxima:** O estacionamento possui limite fixo de **50 vagas**. Novas entradas devem ser bloqueadas quando o pátio estiver lotado.
- **RN02 - Formatos de placa válidos:** Aceitar apenas placas brasileiras no padrão **Antigo** (`/^[A-Z]{3}-?[0-9]{4}$/`) ou **Mercosul** (`/^[A-Z]{3}[0-9][A-Z][0-9]{2}$/`).
- **RN03 - Unicidade da placa:** Não permitir o registro de uma placa que já esteja ativa no pátio, normalizando para maiúsculas e removendo hífens (`ABC-1234` e `ABC1234` são tratadas como a mesma placa).
- **RN04 - Liberação imediata de vaga:** Ao confirmar a saída de um veículo, a vaga é imediatamente liberada nos contadores e na barra de ocupação.

---

## 4. Cenários de Teste

1. **Entrada vazia:** Tentar registrar entrada sem preencher o campo de placa deve exibir erro e não cadastrar.
2. **Placa inválida:** Tentar registrar entrada com texto inválido (ex.: `"G"` ou caracteres especiais) deve ser bloqueado pela validação.
3. **Placa duplicada:** Tentar registrar `ABC1234` quando `ABC-1234` já está no pátio (ou vice-versa) deve ser bloqueado.
4. **Entrada válida:** Registrar placa no padrão antigo (`ABC-1234`) ou Mercosul (`ABC1D23`) deve adicionar o veículo com horário de entrada e atualizar os contadores.
5. **Saída válida:** Clicar em sair em um veículo ativo deve removê-lo da lista e liberar a vaga imediatamente.
6. **Capacidade máxima (50 vagas):** Com 50 veículos ativos, tentar registrar um 51º veículo deve ser bloqueado.
7. **Persistência:** Recarregar a página após cadastrar veículos deve manter todos os registros carregados do `localStorage`.
