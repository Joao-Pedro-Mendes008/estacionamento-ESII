# Controle de Estacionamento

Aplicação web simples para gerenciar a entrada e a saída de veículos em um estacionamento com capacidade máxima de **50 vagas**, com validação de placas brasileiras, monitoramento de ocupação em tempo real e persistência local no navegador.

---

## Funcionalidades

- **Registro de entrada e saída:** cadastro de veículos com liberação imediata da vaga ao registrar saída.
- **Painel de ocupação:** exibição do total de vagas (50), vagas ocupadas, vagas livres e barra de progresso com cores de alerta conforme a lotação.
- **Validação de placas:** aceita apenas os padrões brasileiros **Antigo** (`ABC-1234` / `ABC1234`) e **Mercosul** (`ABC1D23`).
- **Prevenção de duplicidade:** normaliza a placa para maiúsculas e remove hífens para impedir registros duplicados de veículos já ativos no pátio.
- **Horário e permanência:** mostra o horário de entrada (`HH:MM:SS`) e atualiza o tempo de permanência em tempo real.
- **Busca por placa:** filtro instantâneo na lista de veículos estacionados.
- **Persistência local:** gravação automática em `localStorage`, mantendo os dados após recarregar a página.
- **Limpeza do pátio:** botão com confirmação para remover todos os registros ativos.

---

## Regras de Negócio

- **Capacidade máxima:** limite fixo de **50 vagas**, bloqueando novas entradas quando o pátio estiver lotado.
- **Formatos aceitos:** validação por Regex para `/^[A-Z]{3}-?[0-9]{4}$/` (Antigo) e `/^[A-Z]{3}[0-9][A-Z][0-9]{2}$/` (Mercosul).
- **Unicidade:** `ABC-1234` e `ABC1234` são tratadas como a mesma placa enquanto o veículo estiver no pátio.
- **Liberação imediata:** ao registrar a saída, o veículo é removido e a vaga volta a ficar disponível na hora.

---

## Tecnologias Utilizadas

- **HTML5** (estrutura semântica)
- **CSS3** (variáveis CSS e layout responsivo em Grid)
- **JavaScript (Vanilla JS)** (manipulação segura do DOM com `createElement`/`textContent`, validação por Regex e persistência via `localStorage`)

---

## Estrutura de Arquivos

```text
projetoEstacionamento/
├── index.html              # Estrutura da interface
├── style.css               # Estilização simples e responsiva
├── script.js               # Lógica de vagas, validações e persistência
├── requisitos_sistemas.md  # Requisitos, regras de negócio e cenários de teste
└── README.md               # Documentação do projeto
```

---

## Como Executar

1. Clone o repositório:
   ```bash
   git clone https://github.com/Joao-Pedro-Mendes008/estacionamento-ESII.git
   ```
2. Acesse a pasta `estacionamento-ESII`.
3. Abra o arquivo `index.html` diretamente no navegador.

---

## Autor

Desenvolvido por **João Pedro Mendes Fernandes**.
