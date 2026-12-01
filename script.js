// Catálogo sincronizado com as tabelas PROCEDIMENTO e VACINA do banco SQLite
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

// Compatibilidade entre Espécie e Raça (Regra de negócio do Requisito 2)
const racasPorEspecie = {
  "Cão": ["Labrador", "Poodle", "Golden Retriever", "Sem raça definida"],
  "Gato": ["Siamês", "Persa", "Sem raça definida"],
  "Coelho": ["Mini Lop", "Sem raça definida"]
};

// Dados iniciais baseados na carga do script.sql
const registrosIniciais = [
  {
    id: 1,
    dataHora: "2026-09-10T09:00",
    tutorNome: "Ana Lima",
    tutorCpf: "11111111111",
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
    tutorCpf: "22222222222",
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
    tutorCpf: "33333333333",
    animalNome: "Max",
    especie: "Cão",
    raca: "Golden Retriever",
    microchip: "MC-10005",
    veterinario: "Dr. Rafael Lima",
    motivo: "Avaliação cardíaca",
    pagamento: "cartão"
  }
];

const STORAGE_KEY = "patas_felizes_consultas";

function carregarRegistros() {
  const salvos = localStorage.getItem(STORAGE_KEY);
  return salvos ? JSON.parse(salvos) : [...registrosIniciais];
}

function salvarRegistros(lista) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
}

// Renderiza cards de procedimentos e vacinas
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

// Renderiza tabela de consultas e atualiza contadores
function renderizarTabela(textoBusca = "") {
  const tbody = document.getElementById("tabela-consultas");
  const registros = carregarRegistros();
  const termo = textoBusca.toLowerCase().trim();

  const filtrados = registros.filter(
    (r) =>
      r.tutorNome.toLowerCase().includes(termo) ||
      r.animalNome.toLowerCase().includes(termo) ||
      r.veterinario.toLowerCase().includes(termo)
  );

  tbody.innerHTML = "";

  if (filtrados.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7">Nenhum registro encontrado.</td></tr>`;
    return;
  }

  filtrados.forEach((item) => {
    const dataFormatada = item.dataHora.replace("T", " ");
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${dataFormatada}</td>
      <td>${item.tutorNome}<br><small>${item.tutorCpf}</small></td>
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

  // Atualiza estatísticas no topo da landing page
  const cpfsUnicos = new Set(registros.map((r) => r.tutorCpf));
  document.getElementById("stat-tutores").textContent = cpfsUnicos.size;
  document.getElementById("stat-animais").textContent = registros.length;
}

// Atualiza opções de raça conforme a espécie selecionada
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

// Filtros do catálogo
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderizarCatalogo(btn.dataset.filter);
  });
});

// Validação e envio do formulário aplicando as regras de negócio do SQLite
document.getElementById("form-agendamento").addEventListener("submit", (e) => {
  e.preventDefault();
  const feedback = document.getElementById("form-feedback");
  feedback.className = "feedback";

  const tutorNome = document.getElementById("tutor-nome").value.trim();
  const tutorCpf = document.getElementById("tutor-cpf").value.trim();
  const tutorTelefone = document.getElementById("tutor-telefone").value.trim();
  const tutorCep = document.getElementById("tutor-cep").value.trim();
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

  if (!tutorNome || !tutorTelefone || !tutorEndereco || !animalNome || !especie || !dataHora || !motivo) {
    feedback.textContent = "Preencha todos os campos obrigatórios (*).";
    feedback.classList.add("error");
    return;
  }

  // Regra CHECK (length(cpf) = 11)
  if (!/^\d{11}$/.test(tutorCpf)) {
    feedback.textContent = "O CPF deve conter exatamente 11 dígitos numéricos.";
    feedback.classList.add("error");
    return;
  }

  // Regra CHECK (length(cep) = 8)
  if (!/^\d{8}$/.test(tutorCep)) {
    feedback.textContent = "O CEP deve conter exatamente 8 dígitos numéricos.";
    feedback.classList.add("error");
    return;
  }

  // Regra CHECK (peso_atual > 0)
  if (isNaN(peso) || peso <= 0) {
    feedback.textContent = "O peso do animal deve ser maior que zero.";
    feedback.classList.add("error");
    return;
  }

  const registros = carregarRegistros();

  // Regra UNIQUE (microchip)
  if (microchip && registros.some((r) => r.microchip && r.microchip.toLowerCase() === microchip.toLowerCase())) {
    feedback.textContent = "Erro de integridade: este número de microchip já está cadastrado.";
    feedback.classList.add("error");
    return;
  }

  // Regra UNIQUE (idveterinario, data_hora)
  const conflitoHorario = registros.some(
    (r) => r.veterinario === veterinario && r.dataHora === dataHora
  );
  if (conflitoHorario) {
    feedback.textContent = `Conflito de agenda: ${veterinario} já possui consulta neste horário.`;
    feedback.classList.add("error");
    return;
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
  feedback.classList.add("success");
  e.target.reset();
});

// Exclusão de registro na tabela
document.getElementById("tabela-consultas").addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-delete")) {
    const id = Number(e.target.dataset.id);
    const atualizados = carregarRegistros().filter((r) => r.id !== id);
    salvarRegistros(atualizados);
    renderizarTabela(document.getElementById("busca-registro").value);
  }
});

// Busca em tempo real
document.getElementById("busca-registro").addEventListener("input", (e) => {
  renderizarTabela(e.target.value);
});

// Resetar dados iniciais
document.getElementById("btn-limpar").addEventListener("click", () => {
  salvarRegistros([...registrosIniciais]);
  document.getElementById("busca-registro").value = "";
  renderizarTabela();
});

// Inicialização
renderizarCatalogo();
renderizarTabela();
