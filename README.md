# Estacionamento ESII

Aplicação web leve para gerenciar o fluxo de entrada e saída de veículos em um pátio com limite máximo de 50 vagas, rodando diretamente no navegador sem necessidade de servidor ou dependências externas. Projeto desenvolvido para a disciplina de Engenharia de Software II.

## Como funciona

Ao informar a placa do veículo no formulário, o sistema verifica se o formato corresponde ao padrão brasileiro antigo (`ABC-1234` ou `ABC1234`) ou ao padrão Mercosul (`ABC1D23`). A placa é normalizada em letras maiúsculas e sem hífen antes de ser armazenada, evitando que o mesmo automóvel seja cadastrado duas vezes enquanto estiver no pátio. Quando todas as 50 vagas estão ocupadas, novas entradas passam a ser bloqueadas até que alguma saída seja registrada.

Cada registro exibe o horário de entrada e atualiza o tempo de permanência ao vivo a cada segundo. Os dados ficam salvos no `localStorage` do navegador, preservando o estado do pátio mesmo após fechar ou recarregar a página.

## Principais recursos

- Contadores dinâmicos de vagas totais, ocupadas e livres acompanhados de barra de ocupação por faixa de lotação
- Validação de placas nos formatos antigo e Mercosul por expressões regulares
- Bloqueio de placas duplicadas e trava ao atingir a capacidade máxima de 50 veículos
- Filtro de busca rápida por placa na listagem de veículos estacionados
- Remoção individual na saída do veículo ou limpeza completa do pátio mediante confirmação
- Construção segura dos elementos da tabela via DOM para evitar injeção de HTML

## Organização dos arquivos

- `index.html` — marcação semântica da página com os painéis de ocupação, entrada e listagem
- `style.css` — layout simples e responsivo em CSS Grid com variáveis de cores
- `script.js` — controle de estado, validação de placas, cálculo de permanência e persistência local
- `requisitos_sistemas.md` — documentação dos requisitos funcionais, não funcionais, regras de negócio e casos de teste

## Execução local

Por utilizar apenas HTML5, CSS3 e JavaScript puro, basta clonar o repositório e abrir o arquivo `index.html` em qualquer navegador moderno:

```bash
git clone https://github.com/Joao-Pedro-Mendes008/estacionamento-ESII.git
```

Depois de clonar, acesse a pasta `estacionamento-ESII` e abra `index.html`.

Desenvolvido por João Pedro Mendes Fernandes — Engenharia de Software II.
