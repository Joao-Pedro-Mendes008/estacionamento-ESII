const CAPACIDADE_MAXIMA = 50;
const STORAGE_KEY = 'estacionamento_veiculos';
const REGEX_ANTIGO = /^[A-Z]{3}-?[0-9]{4}$/;
const REGEX_MERCOSUL = /^[A-Z]{3}[0-9][A-Z][0-9]{2}$/;

let veiculos = [];

function carregarVeiculos() {
  try {
    const dados = localStorage.getItem(STORAGE_KEY);
    if (!dados) return [];
    const parsed = JSON.parse(dados);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.placa === 'string' &&
        typeof item.entrada === 'string' &&
        typeof item.timestamp === 'number'
    );
  } catch {
    return [];
  }
}

function salvarVeiculos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(veiculos));
  } catch {
    // Ignora falhas de armazenamento caso localStorage esteja indisponivel
  }
}

function normalizarPlaca(valor) {
  return String(valor || '').trim().toUpperCase().replace(/-/g, '');
}

function validarPlaca(valor) {
  const limpa = String(valor || '').trim().toUpperCase();
  return REGEX_ANTIGO.test(limpa) || REGEX_MERCOSUL.test(limpa);
}

function formatarHora(ts) {
  return new Date(ts).toLocaleTimeString('pt-BR', { hour12: false });
}

function formatarPermanencia(ts, agora = Date.now()) {
  const segundosTotais = Math.max(0, Math.floor((agora - ts) / 1000));
  const horas = String(Math.floor(segundosTotais / 3600)).padStart(2, '0');
  const minutos = String(Math.floor((segundosTotais % 3600) / 60)).padStart(2, '0');
  const segundos = String(segundosTotais % 60).padStart(2, '0');
  return `${horas}:${minutos}:${segundos}`;
}

function exibirFeedback(texto, tipo) {
  const el = document.getElementById('mensagem-feedback');
  if (!el) return;
  el.textContent = texto;
  el.className = 'mensagem-feedback';
  if (tipo) {
    el.classList.add(tipo);
  }
}

function atualizarResumo() {
  const totalEl = document.getElementById('total-vagas');
  const ocupadasEl = document.getElementById('vagas-ocupadas');
  const livresEl = document.getElementById('vagas-livres');
  const barraEl = document.getElementById('barra-preenchimento');
  const textoOcupacaoEl = document.getElementById('texto-ocupacao');

  const ocupadas = veiculos.length;
  const livres = CAPACIDADE_MAXIMA - ocupadas;
  const percentual = Math.round((ocupadas / CAPACIDADE_MAXIMA) * 100);

  if (totalEl) totalEl.textContent = String(CAPACIDADE_MAXIMA);
  if (ocupadasEl) ocupadasEl.textContent = String(ocupadas);
  if (livresEl) livresEl.textContent = String(livres);

  if (barraEl) {
    barraEl.style.width = `${percentual}%`;
    barraEl.className = 'barra-preenchimento';
    if (percentual >= 90) {
      barraEl.classList.add('critico');
    } else if (percentual >= 70) {
      barraEl.classList.add('alerta');
    } else {
      barraEl.classList.add('normal');
    }
  }

  if (textoOcupacaoEl) {
    textoOcupacaoEl.textContent =
      ocupadas >= CAPACIDADE_MAXIMA
        ? '100% ocupado - Pátio lotado'
        : `${percentual}% ocupado`;
  }
}

function renderizarLista() {
  const tbody = document.getElementById('lista-veiculos');
  const vazioEl = document.getElementById('mensagem-vazio');
  const buscaEl = document.getElementById('input-busca');
  if (!tbody) return;

  const filtro = normalizarPlaca(buscaEl ? buscaEl.value : '');
  const filtrados = filtro
    ? veiculos.filter((v) => v.placa.includes(filtro))
    : veiculos;

  tbody.textContent = '';

  if (filtrados.length === 0) {
    if (vazioEl) {
      vazioEl.textContent =
        veiculos.length === 0
          ? 'Nenhum veículo no pátio.'
          : 'Nenhum veículo encontrado para a busca.';
      vazioEl.classList.remove('oculto');
    }
    return;
  }

  if (vazioEl) {
    vazioEl.classList.add('oculto');
  }

  const agora = Date.now();
  filtrados.forEach((veiculo) => {
    const tr = document.createElement('tr');

    const tdPlaca = document.createElement('td');
    tdPlaca.textContent = veiculo.placa;

    const tdEntrada = document.createElement('td');
    tdEntrada.textContent = veiculo.entrada;

    const tdPermanencia = document.createElement('td');
    tdPermanencia.dataset.timestamp = String(veiculo.timestamp);
    tdPermanencia.textContent = formatarPermanencia(veiculo.timestamp, agora);

    const tdAcao = document.createElement('td');
    const btnSaida = document.createElement('button');
    btnSaida.type = 'button';
    btnSaida.className = 'btn-sair';
    btnSaida.textContent = 'Registrar Saída';
    btnSaida.addEventListener('click', () => registrarSaida(veiculo.placa));
    tdAcao.appendChild(btnSaida);

    tr.appendChild(tdPlaca);
    tr.appendChild(tdEntrada);
    tr.appendChild(tdPermanencia);
    tr.appendChild(tdAcao);
    tbody.appendChild(tr);
  });
}

function atualizarTemposPermanencia() {
  const celulas = document.querySelectorAll('td[data-timestamp]');
  const agora = Date.now();
  celulas.forEach((td) => {
    const ts = Number(td.dataset.timestamp);
    if (!Number.isNaN(ts)) {
      td.textContent = formatarPermanencia(ts, agora);
    }
  });
}

function atualizarTela() {
  atualizarResumo();
  renderizarLista();
}

function registrarEntrada(event) {
  if (event && typeof event.preventDefault === 'function') {
    event.preventDefault();
  }

  const inputPlaca = document.getElementById('input-placa');
  if (!inputPlaca) return false;

  const valorBruto = inputPlaca.value.trim();
  if (!valorBruto) {
    exibirFeedback('Informe uma placa.', 'erro');
    return false;
  }

  if (!validarPlaca(valorBruto)) {
    exibirFeedback('Formato de placa inválido. Use ABC-1234 ou ABC1D23.', 'erro');
    return false;
  }

  const placaNormalizada = normalizarPlaca(valorBruto);
  const jaExiste = veiculos.some((v) => v.placa === placaNormalizada);
  if (jaExiste) {
    exibirFeedback('Veículo já está estacionado no pátio.', 'erro');
    return false;
  }

  if (veiculos.length >= CAPACIDADE_MAXIMA) {
    exibirFeedback('Estacionamento lotado (limite de 50 vagas).', 'erro');
    return false;
  }

  const timestamp = Date.now();
  veiculos.push({
    placa: placaNormalizada,
    entrada: formatarHora(timestamp),
    timestamp
  });

  salvarVeiculos();
  inputPlaca.value = '';
  exibirFeedback(`Entrada registrada para ${placaNormalizada}.`, 'sucesso');
  atualizarTela();
  return true;
}

function registrarSaida(placa) {
  const tamanhoAnterior = veiculos.length;
  veiculos = veiculos.filter((v) => v.placa !== placa);
  if (veiculos.length === tamanhoAnterior) return false;

  salvarVeiculos();
  exibirFeedback(`Saída registrada para ${placa}.`, 'sucesso');
  atualizarTela();
  return true;
}

function limparPatio() {
  if (veiculos.length === 0) {
    exibirFeedback('O pátio já está vazio.', 'erro');
    return false;
  }

  if (!window.confirm('Deseja remover todos os veículos do pátio?')) {
    return false;
  }

  veiculos = [];
  salvarVeiculos();
  exibirFeedback('Pátio limpo com sucesso.', 'sucesso');
  atualizarTela();
  return true;
}

function iniciarAplicacao() {
  veiculos = carregarVeiculos();
  atualizarTela();

  const formEntrada = document.getElementById('form-entrada');
  const inputBusca = document.getElementById('input-busca');
  const btnLimpar = document.getElementById('btn-limpar');

  if (formEntrada) {
    formEntrada.addEventListener('submit', registrarEntrada);
  }
  if (inputBusca) {
    inputBusca.addEventListener('input', renderizarLista);
  }
  if (btnLimpar) {
    btnLimpar.addEventListener('click', limparPatio);
  }

  setInterval(atualizarTemposPermanencia, 1000);
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', iniciarAplicacao);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    CAPACIDADE_MAXIMA,
    STORAGE_KEY,
    carregarVeiculos,
    normalizarPlaca,
    validarPlaca,
    formatarHora,
    formatarPermanencia,
    registrarEntrada,
    registrarSaida,
    limparPatio,
    iniciarAplicacao,
    getVeiculos: () => veiculos,
    setVeiculos: (lista) => {
      veiculos = lista;
    }
  };
}
