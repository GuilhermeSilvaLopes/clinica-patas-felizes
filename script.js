const catalogoItens = [
  {
    tipo: "procedimento",
    codigo: "PROC-001",
    nome: "Aplicação de Vacina V10",
    detalhe: "Imunização polivalente canina",
    valor: "R$ 90,00"
  },
  {
    tipo: "procedimento",
    codigo: "PROC-002",
    nome: "Limpeza Otológica",
    detalhe: "Higienização e tratamento auricular",
    valor: "R$ 45,00"
  },
  {
    tipo: "procedimento",
    codigo: "PROC-003",
    nome: "Ecocardiograma",
    detalhe: "Exame cardiológico por imagem",
    valor: "R$ 120,00"
  },
  {
    tipo: "procedimento",
    codigo: "PROC-005",
    nome: "Raspado de Pele",
    detalhe: "Exame dermatológico parasitológico",
    valor: "R$ 80,00"
  },
  {
    tipo: "vacina",
    codigo: "VAC-01",
    nome: "Antirrábica",
    detalhe: "Doença prevenida: Raiva • Reforço anual",
    valor: "Estoque: 30 doses"
  },
  {
    tipo: "vacina",
    codigo: "VAC-02",
    nome: "Polivalente V10",
    detalhe: "Doença prevenida: Cinomose e Parvovirose",
    valor: "Estoque: 25 doses"
  },
  {
    tipo: "vacina",
    codigo: "VAC-03",
    nome: "Quádrupla Felina V4",
    detalhe: "Doença prevenida: Rinotraqueíte e Panleucopenia",
    valor: "Estoque: 20 doses"
  }
];

const racasPorEspecie = {
  "Cão": ["Labrador", "Poodle", "Golden Retriever", "Sem raça definida"],
  "Gato": ["Siamês", "Persa", "Sem raça definida"],
  "Coelho": ["Mini Lop", "Sem raça definida"]
};

const registrosIniciais = [
  {
    id: 1,
    dataHora: "2026-09-10T09:00",
    tutorNome: "Ana Lima",
    tutorCpf: "111.111.111-11",
    animalNome: "Thor",
    especie: "Cão",
    raca: "Labrador",
    microchip: "MC-10001",
    veterinario: "Dr. Paulo Mendes",
    motivo: "Check-up anual",
    pagamento: "PIX"
  },
  {
    id: 2,
    dataHora: "2026-09-12T10:30",
    tutorNome: "Carlos Silva",
    tutorCpf: "222.222.222-22",
    animalNome: "Mimi",
    especie: "Gato",
    raca: "Siamês",
    microchip: "MC-10002",
    veterinario: "Dra. Clara Souza",
    motivo: "Coceira na orelha",
    pagamento: "cartão"
  },
  {
    id: 3,
    dataHora: "2026-09-15T14:00",
    tutorNome: "Mariana Costa",
    tutorCpf: "333.333.333-33",
    animalNome: "Max",
    especie: "Cão",
    raca: "Golden Retriever",
    microchip: "MC-10005",
    veterinario: "Dr. Rafael Lima",
    motivo: "Avaliação cardíaca",
    pagamento: "cartão"
  }
];

const STORAGE_KEY = "patas_felizes_consultas_v2";

function apenasDigitos(valor) {
  return (valor || "").replace(/\D/g, "");
}

function formatarCPF(valor) {
  const d = apenasDigitos(valor).slice(0, 11);
  if (d.length <= 3) return d;
  if (d.length <= 6) return `${d.slice(0, 3)}.${d.slice(3)}`;
  if (d.length <= 9) return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6)}`;
  return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
}

function formatarTelefone(valor) {
  const d = apenasDigitos(valor).slice(0, 11);
  if (d.length === 0) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function formatarCEP(valor) {
  const d = apenasDigitos(valor).slice(0, 8);
  if (d.length <= 5) return d;
  return `${d.slice(0, 5)}-${d.slice(5)}`;
}

function formatarDataHoraBR(isoLocal) {
  if (!isoLocal || !isoLocal.includes("T")) return isoLocal || "";
  const [dataParte, horaParte] = isoLocal.split("T");
  const [ano, mes, dia] = dataParte.split("-");
  const horaMinuto = (horaParte || "").slice(0, 5);
  return `${dia}/${mes}/${ano} às ${horaMinuto}`;
}

function validarCPF(cpfFormatado) {
  const cpf = apenasDigitos(cpfFormatado);
  if (cpf.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cpf)) return false;

  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += parseInt(cpf.charAt(i), 10) * (10 - i);
  }
  let resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.charAt(9), 10)) return false;

  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += parseInt(cpf.charAt(i), 10) * (11 - i);
  }
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  return resto === parseInt(cpf.charAt(10), 10);
}

function validarEmail(email) {
  if (!email) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function limparDestaquesErro() {
  document.querySelectorAll("#form-agendamento .input-error").forEach((el) => {
    el.classList.remove("input-error");
  });
}

function marcarErro(campoId, mensagem) {
  const feedback = document.getElementById("form-feedback");
  const campo = document.getElementById(campoId);
  if (campo) {
    campo.classList.add("input-error");
    campo.focus();
  }
  feedback.textContent = mensagem;
  feedback.className = "feedback error";
}

function carregarRegistros() {
  const salvos = localStorage.getItem(STORAGE_KEY);
  return salvos ? JSON.parse(salvos) : [...registrosIniciais];
}

function salvarRegistros(lista) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
}

function renderizarCatalogo(filtro = "todos") {
  const grid = document.getElementById("catalogo-grid");
  grid.innerHTML = "";

  const filtrados =
    filtro === "todos"
      ? catalogoItens
      : catalogoItens.filter((item) => item.tipo === filtro);

  filtrados.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <span class="tag ${item.tipo === "vacina" ? "vacina" : ""}">
        ${item.tipo === "vacina" ? "Vacina" : item.codigo}
      </span>
      <h3>${item.nome}</h3>
      <p>${item.detalhe}</p>
      <div class="price">${item.valor}</div>
    `;
    grid.appendChild(card);
  });
}

function renderizarTabela(textoBusca = "") {
  const tbody = document.getElementById("tabela-consultas");
  const registros = carregarRegistros();
  const termo = textoBusca.toLowerCase().trim();

  const filtrados = registros.filter(
    (r) =>
      r.tutorNome.toLowerCase().includes(termo) ||
      apenasDigitos(r.tutorCpf).includes(apenasDigitos(termo)) ||
      r.tutorCpf.toLowerCase().includes(termo) ||
      r.animalNome.toLowerCase().includes(termo) ||
      r.veterinario.toLowerCase().includes(termo)
  );

  tbody.innerHTML = "";

  if (filtrados.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7">Nenhum registro encontrado.</td></tr>`;
    return;
  }

  filtrados.forEach((item) => {
    const cpfExibido = formatarCPF(item.tutorCpf);
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${formatarDataHoraBR(item.dataHora)}</td>
      <td>${item.tutorNome}<br><small>${cpfExibido}</small></td>
      <td>${item.animalNome} (${item.especie} - ${item.raca})</td>
      <td>${item.veterinario}</td>
      <td>${item.motivo}</td>
      <td>${item.pagamento}</td>
      <td>
        <button class="btn-delete" data-id="${item.id}">Excluir</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  const cpfsUnicos = new Set(registros.map((r) => apenasDigitos(r.tutorCpf)));
  document.getElementById("stat-tutores").textContent = cpfsUnicos.size;
  document.getElementById("stat-animais").textContent = registros.length;
}

document.getElementById("tutor-cpf").addEventListener("input", (e) => {
  e.target.value = formatarCPF(e.target.value);
});

document.getElementById("tutor-telefone").addEventListener("input", (e) => {
  e.target.value = formatarTelefone(e.target.value);
});

document.getElementById("tutor-cep").addEventListener("input", (e) => {
  e.target.value = formatarCEP(e.target.value);
});

document.getElementById("animal-especie").addEventListener("change", (e) => {
  const selectRaca = document.getElementById("animal-raca");
  const racas = racasPorEspecie[e.target.value] || ["Sem raça definida"];

  selectRaca.innerHTML = "";
  racas.forEach((raca) => {
    const opt = document.createElement("option");
    opt.value = raca;
    opt.textContent = raca;
    selectRaca.appendChild(opt);
  });
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderizarCatalogo(btn.dataset.filter);
  });
});

document.getElementById("form-agendamento").addEventListener("submit", (e) => {
  e.preventDefault();
  limparDestaquesErro();
  const feedback = document.getElementById("form-feedback");
  feedback.className = "feedback";
  feedback.textContent = "";

  const tutorNome = document.getElementById("tutor-nome").value.trim();
  const tutorCpf = formatarCPF(document.getElementById("tutor-cpf").value);
  const telefoneDigits = apenasDigitos(document.getElementById("tutor-telefone").value);
  const tutorEmail = document.getElementById("tutor-email").value.trim();
  const cepDigits = apenasDigitos(document.getElementById("tutor-cep").value);
  const tutorEndereco = document.getElementById("tutor-endereco").value.trim();

  const animalNome = document.getElementById("animal-nome").value.trim();
  const especie = document.getElementById("animal-especie").value;
  const raca = document.getElementById("animal-raca").value;
  const peso = parseFloat(document.getElementById("animal-peso").value);
  const microchip = document.getElementById("animal-microchip").value.trim();

  const veterinario = document.getElementById("consulta-vet").value;
  const dataHora = document.getElementById("consulta-data").value;
  const pagamento = document.getElementById("consulta-pagamento").value;
  const motivo = document.getElementById("consulta-motivo").value.trim();

  if (tutorNome.length < 2) {
    return marcarErro("tutor-nome", "Informe o nome completo do tutor.");
  }

  if (!validarCPF(tutorCpf)) {
    return marcarErro("tutor-cpf", "CPF inválido. Digite um CPF válido no formato 000.000.000-00.");
  }

  if (telefoneDigits.length < 10 || telefoneDigits.length > 11) {
    return marcarErro("tutor-telefone", "Telefone inválido. Informe DDD + número (10 ou 11 dígitos).");
  }

  if (!validarEmail(tutorEmail)) {
    return marcarErro("tutor-email", "E-mail inválido. Verifique o endereço digitado.");
  }

  if (cepDigits.length !== 8) {
    return marcarErro("tutor-cep", "CEP inválido. Digite os 8 dígitos numéricos (00000-000).");
  }

  if (tutorEndereco.length < 5) {
    return marcarErro("tutor-endereco", "Informe o endereço completo do tutor.");
  }

  if (animalNome.length < 1) {
    return marcarErro("animal-nome", "Informe o nome do animal.");
  }

  if (!especie) {
    return marcarErro("animal-especie", "Selecione a espécie do animal.");
  }

  if (isNaN(peso) || peso <= 0) {
    return marcarErro("animal-peso", "O peso do animal deve ser maior que zero.");
  }

  if (!dataHora) {
    return marcarErro("consulta-data", "Selecione a data e a hora da consulta.");
  }

  if (motivo.length < 3) {
    return marcarErro("consulta-motivo", "Descreva o motivo do atendimento.");
  }

  const registros = carregarRegistros();

  if (microchip && registros.some((r) => r.microchip && r.microchip.toLowerCase() === microchip.toLowerCase())) {
    return marcarErro("animal-microchip", "Erro de integridade: este número de microchip já está cadastrado.");
  }

  const conflitoHorario = registros.some(
    (r) => r.veterinario === veterinario && r.dataHora === dataHora
  );
  if (conflitoHorario) {
    return marcarErro("consulta-data", `Conflito de agenda: ${veterinario} já possui consulta neste horário.`);
  }

  const novoRegistro = {
    id: Date.now(),
    dataHora,
    tutorNome,
    tutorCpf,
    animalNome,
    especie,
    raca,
    microchip: microchip || null,
    veterinario,
    motivo,
    pagamento
  };

  registros.push(novoRegistro);
  salvarRegistros(registros);
  renderizarTabela();

  feedback.textContent = "Agendamento e cadastro realizados com sucesso!";
  feedback.className = "feedback success";
  e.target.reset();
});

document.getElementById("tabela-consultas").addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-delete")) {
    const id = Number(e.target.dataset.id);
    const atualizados = carregarRegistros().filter((r) => r.id !== id);
    salvarRegistros(atualizados);
    renderizarTabela(document.getElementById("busca-registro").value);
  }
});

document.getElementById("busca-registro").addEventListener("input", (e) => {
  renderizarTabela(e.target.value);
});

document.getElementById("btn-limpar").addEventListener("click", () => {
  salvarRegistros([...registrosIniciais]);
  document.getElementById("busca-registro").value = "";
  renderizarTabela();
});

renderizarCatalogo();
renderizarTabela();
