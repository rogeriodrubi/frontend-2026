// ============================================
// CADASTRO DE PESSOAS - Prática de Arrow Functions
// ============================================

// Array para armazenar todas as pessoas cadastradas
let pessoas = [];

// Elementos do DOM
const formCadastro = document.getElementById("formCadastro");
const listaPessoas = document.getElementById("listaPessoas");
const buscarNome = document.getElementById("buscarNome");
const filtrarIdadeMin = document.getElementById("filtrarIdadeMin");
const filtrarIdadeMax = document.getElementById("filtrarIdadeMax");
const filtrarCidade = document.getElementById("filtrarCidade");
const filtrarProfissao = document.getElementById("filtrarProfissao");
const btnLimparFiltros = document.getElementById("btnLimparFiltros");
const btnOrdenarNome = document.getElementById("btnOrdenarNome");
const btnOrdenarIdade = document.getElementById("btnOrdenarIdade");

// ============================================
// FUNÇÕES DE MANIPULAÇÃO DE DADOS (Arrow Functions)
// ============================================

// Arrow Function para criar uma nova pessoa
const criarPessoa = (nome, idade, cidade, profissao) => ({
  id: Date.now(), // ID único baseado em timestamp
  nome: nome.trim(),
  idade: parseInt(idade),
  cidade: cidade.trim(),
  profissao: profissao.trim(),
});

// Arrow Function para adicionar pessoa ao array
const adicionarPessoa = (pessoa) => {
  pessoas.push(pessoa);
  atualizarInterface();
};

// Arrow Function para remover pessoa por ID
const removerPessoa = (id) => {
  pessoas = pessoas.filter((pessoa) => pessoa.id !== id);
  atualizarInterface();
};

// ============================================
// FUNÇÕES DE FILTRO (usando Arrow Functions)
// ============================================

// Arrow Function para buscar por nome
const buscarPorNome = (nome) => {
  const termo = nome.toLowerCase().trim();
  if (!termo) return pessoas;
  return pessoas.filter((pessoa) => pessoa.nome.toLowerCase().includes(termo));
};

// Arrow Function para filtrar por idade mínima
const filtrarPorIdadeMin = (idadeMin) => {
  if (!idadeMin) return pessoas;
  return pessoas.filter((pessoa) => pessoa.idade >= parseInt(idadeMin));
};

// Arrow Function para filtrar por idade máxima
const filtrarPorIdadeMax = (idadeMax) => {
  if (!idadeMax) return pessoas;
  return pessoas.filter((pessoa) => pessoa.idade <= parseInt(idadeMax));
};

// Arrow Function para filtrar por cidade
const filtrarPorCidade = (cidade) => {
  if (!cidade) return pessoas;
  return pessoas.filter((pessoa) => pessoa.cidade === cidade);
};

// Arrow Function para filtrar por profissão
const filtrarPorProfissao = (profissao) => {
  if (!profissao) return pessoas;
  return pessoas.filter((pessoa) => pessoa.profissao === profissao);
};

// Arrow Function para aplicar todos os filtros combinados
const aplicarFiltros = () => {
  let resultado = pessoas;

  // Aplicar busca por nome
  if (buscarNome.value.trim()) {
    resultado = buscarPorNome(buscarNome.value);
  }

  // Aplicar filtro de idade mínima
  if (filtrarIdadeMin.value) {
    resultado = resultado.filter(
      (pessoa) => pessoa.idade >= parseInt(filtrarIdadeMin.value)
    );
  }

  // Aplicar filtro de idade máxima
  if (filtrarIdadeMax.value) {
    resultado = resultado.filter(
      (pessoa) => pessoa.idade <= parseInt(filtrarIdadeMax.value)
    );
  }

  // Aplicar filtro de cidade
  if (filtrarCidade.value) {
    resultado = resultado.filter(
      (pessoa) => pessoa.cidade === filtrarCidade.value
    );
  }

  // Aplicar filtro de profissão
  if (filtrarProfissao.value) {
    resultado = resultado.filter(
      (pessoa) => pessoa.profissao === filtrarProfissao.value
    );
  }

  return resultado;
};

// ============================================
// FUNÇÕES DE ORDENAÇÃO (usando Arrow Functions)
// ============================================

// Arrow Function para ordenar por nome
const ordenarPorNome = () => {
  pessoas.sort((a, b) => {
    const nomeA = a.nome.toLowerCase();
    const nomeB = b.nome.toLowerCase();
    return nomeA.localeCompare(nomeB);
  });
  atualizarInterface();
};

// Arrow Function para ordenar por idade
const ordenarPorIdade = () => {
  pessoas.sort((a, b) => a.idade - b.idade);
  atualizarInterface();
};

// ============================================
// FUNÇÕES DE ESTATÍSTICAS (usando Arrow Functions)
// ============================================

// Arrow Function para calcular idade média usando reduce
const calcularIdadeMedia = () => {
  if (pessoas.length === 0) return 0;
  const somaIdades = pessoas.reduce((soma, pessoa) => soma + pessoa.idade, 0);
  return Math.round(somaIdades / pessoas.length);
};

// Arrow Function para obter cidades únicas usando map e Set
const obterCidadesUnicas = () => {
  const cidades = pessoas.map((pessoa) => pessoa.cidade);
  return [...new Set(cidades)].length;
};

// Arrow Function para obter profissões únicas usando map e Set
const obterProfissoesUnicas = () => {
  const profissoes = pessoas.map((pessoa) => pessoa.profissao);
  return [...new Set(profissoes)].length;
};

// Arrow Function para atualizar estatísticas
const atualizarEstatisticas = () => {
  document.getElementById("totalPessoas").textContent = pessoas.length;
  document.getElementById("mediaIdade").textContent = calcularIdadeMedia();
  document.getElementById("totalCidades").textContent = obterCidadesUnicas();
  document.getElementById("totalProfissoes").textContent =
    obterProfissoesUnicas();
};

// ============================================
// FUNÇÕES DE INTERFACE (usando Arrow Functions)
// ============================================

// Arrow Function para criar elemento HTML de pessoa
const criarCardPessoa = (pessoa) => {
  const card = document.createElement("div");
  card.className = "pessoa-card";
  card.innerHTML = `
        <div class="pessoa-info">
            <div class="pessoa-nome">${pessoa.nome}</div>
            <div class="pessoa-detalhes">
                <div class="pessoa-detalhe">
                    <strong>Idade:</strong> ${pessoa.idade} anos
                </div>
                <div class="pessoa-detalhe">
                    <strong>Cidade:</strong> ${pessoa.cidade}
                </div>
                <div class="pessoa-detalhe">
                    <strong>Profissão:</strong> ${pessoa.profissao}
                </div>
            </div>
        </div>
        <button class="btn-remover" data-id="${pessoa.id}">Remover</button>
    `;

  // Adicionar evento de remoção usando arrow function
  const btnRemover = card.querySelector(".btn-remover");
  btnRemover.addEventListener("click", () => removerPessoa(pessoa.id));

  return card;
};

// Arrow Function para renderizar lista de pessoas
const renderizarLista = () => {
  const pessoasFiltradas = aplicarFiltros();
  const contador = document.getElementById("contadorResultados");

  // Atualizar contador de resultados
  if (pessoasFiltradas.length === 0) {
    contador.textContent = "Nenhuma pessoa encontrada";
  } else if (pessoasFiltradas.length === pessoas.length) {
    contador.textContent = `${pessoas.length} pessoa(s) cadastrada(s)`;
  } else {
    contador.textContent = `${pessoasFiltradas.length} de ${pessoas.length} pessoa(s)`;
  }

  // Limpar lista atual
  listaPessoas.innerHTML = "";

  // Se não houver pessoas, mostrar mensagem
  if (pessoasFiltradas.length === 0 && pessoas.length === 0) {
    listaPessoas.innerHTML =
      '<p class="empty-message">Nenhuma pessoa cadastrada ainda. Cadastre a primeira pessoa acima!</p>';
    return;
  }

  if (pessoasFiltradas.length === 0) {
    listaPessoas.innerHTML =
      '<p class="empty-message">Nenhuma pessoa encontrada com os filtros aplicados.</p>';
    return;
  }

  // Renderizar cada pessoa usando map
  pessoasFiltradas.forEach((pessoa) => {
    listaPessoas.appendChild(criarCardPessoa(pessoa));
  });
};

// Arrow Function para atualizar opções dos selects de filtro
const atualizarOpcoesFiltros = () => {
  // Obter cidades únicas usando map e Set
  const cidades = [...new Set(pessoas.map((pessoa) => pessoa.cidade))].sort();

  // Obter profissões únicas usando map e Set
  const profissoes = [
    ...new Set(pessoas.map((pessoa) => pessoa.profissao)),
  ].sort();

  // Atualizar select de cidades
  const cidadeAtual = filtrarCidade.value;
  filtrarCidade.innerHTML = '<option value="">Todas as cidades</option>';
  cidades.forEach((cidade) => {
    const option = document.createElement("option");
    option.value = cidade;
    option.textContent = cidade;
    if (cidade === cidadeAtual) option.selected = true;
    filtrarCidade.appendChild(option);
  });

  // Atualizar select de profissões
  const profissaoAtual = filtrarProfissao.value;
  filtrarProfissao.innerHTML = '<option value="">Todas as profissões</option>';
  profissoes.forEach((profissao) => {
    const option = document.createElement("option");
    option.value = profissao;
    option.textContent = profissao;
    if (profissao === profissaoAtual) option.selected = true;
    filtrarProfissao.appendChild(option);
  });
};

// Arrow Function para atualizar toda a interface
const atualizarInterface = () => {
  atualizarOpcoesFiltros();
  renderizarLista();
  atualizarEstatisticas();
};

// Arrow Function para limpar todos os filtros
const limparFiltros = () => {
  buscarNome.value = "";
  filtrarIdadeMin.value = "";
  filtrarIdadeMax.value = "";
  filtrarCidade.value = "";
  filtrarProfissao.value = "";
  atualizarInterface();
};

// ============================================
// EVENT LISTENERS (usando Arrow Functions)
// ============================================

// Event listener do formulário usando arrow function
formCadastro.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const idade = document.getElementById("idade").value;
  const cidade = document.getElementById("cidade").value;
  const profissao = document.getElementById("profissao").value;

  // Criar e adicionar pessoa usando arrow functions
  const novaPessoa = criarPessoa(nome, idade, cidade, profissao);
  adicionarPessoa(novaPessoa);

  // Limpar formulário
  formCadastro.reset();

  // Mostrar feedback visual
  const btnSubmit = formCadastro.querySelector("button");
  const textoOriginal = btnSubmit.textContent;
  btnSubmit.textContent = "✓ Cadastrado!";
  btnSubmit.style.background = "#28a745";

  setTimeout(() => {
    btnSubmit.textContent = textoOriginal;
    btnSubmit.style.background = "";
  }, 2000);
});

// Event listeners dos filtros usando arrow functions
buscarNome.addEventListener("input", () => atualizarInterface());
filtrarIdadeMin.addEventListener("input", () => atualizarInterface());
filtrarIdadeMax.addEventListener("input", () => atualizarInterface());
filtrarCidade.addEventListener("change", () => atualizarInterface());
filtrarProfissao.addEventListener("change", () => atualizarInterface());

// Event listeners dos botões usando arrow functions
btnLimparFiltros.addEventListener("click", () => limparFiltros());
btnOrdenarNome.addEventListener("click", () => ordenarPorNome());
btnOrdenarIdade.addEventListener("click", () => ordenarPorIdade());

// ============================================
// INICIALIZAÇÃO
// ============================================

// Adicionar algumas pessoas de exemplo usando arrow functions
const pessoasExemplo = [
  criarPessoa("Ana Silva", 28, "São Paulo", "Desenvolvedora"),
  criarPessoa("Bruno Santos", 35, "Rio de Janeiro", "Designer"),
  criarPessoa("Carlos Oliveira", 22, "Belo Horizonte", "Estudante"),
  criarPessoa("Diana Costa", 30, "São Paulo", "Desenvolvedora"),
  criarPessoa("Eduardo Lima", 45, "Curitiba", "Gerente"),
];

// Adicionar pessoas de exemplo usando forEach
pessoasExemplo.forEach((pessoa) => adicionarPessoa(pessoa));

// Inicializar interface
atualizarInterface();

console.log("✅ Sistema de Cadastro de Pessoas iniciado!");
console.log("📚 Este projeto demonstra o uso prático de Arrow Functions:");
console.log("   - map() para transformar arrays");
console.log("   - filter() para filtrar elementos");
console.log("   - find() para buscar elementos");
console.log("   - reduce() para calcular valores");
console.log("   - forEach() para iterar sobre arrays");
console.log("   - Arrow functions como callbacks");
