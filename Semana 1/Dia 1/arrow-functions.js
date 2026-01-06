// ============================================
// ARROW FUNCTIONS - Guia Completo de Estudo
// ============================================

console.log("=== 1. SINTAXE BÁSICA ===\n");

// Função tradicional
function somarTradicional(a, b) {
  return a + b;
}

// Arrow Function equivalente
const somarArrow = (a, b) => {
  return a + b;
};

// Arrow Function com retorno implícito (quando há apenas uma expressão)
const somarImplicito = (a, b) => a + b;

console.log("Tradicional:", somarTradicional(5, 3));
console.log("Arrow:", somarArrow(5, 3));
console.log("Arrow implícito:", somarImplicito(5, 3));

console.log("\n=== 2. CASOS ESPECIAIS DE SINTAXE ===\n");

// Um único parâmetro - parênteses são opcionais
const dobrar = (numero) => numero * 2;
console.log("Dobrar 7:", dobrar(7));

// Sem parâmetros - parênteses são obrigatórios
const saudacao = () => "Olá, mundo!";
console.log(saudacao());

// Múltiplos parâmetros - parênteses são obrigatórios
const multiplicar = (x, y, z) => x * y * z;
console.log("Multiplicar 2*3*4:", multiplicar(2, 3, 4));

console.log("\n=== 3. RETORNO DE OBJETOS ===\n");

// Função tradicional que retorna objeto
function criarUsuarioTradicional(nome, idade) {
  return {
    nome: nome,
    idade: idade,
    ativo: true,
  };
}

// Arrow Function com retorno de objeto
// IMPORTANTE: Precisa de parênteses ao redor do objeto para retorno implícito
const criarUsuarioArrow = (nome, idade) => ({
  nome: nome,
  idade: idade,
  ativo: true,
});

// Arrow Function com retorno explícito (chaves + return)
const criarUsuarioExplicito = (nome, idade) => {
  return {
    nome: nome,
    idade: idade,
    ativo: true,
  };
};

console.log("Usuário tradicional:", criarUsuarioTradicional("João", 25));
console.log("Usuário arrow:", criarUsuarioArrow("Maria", 30));
console.log("Usuário explícito:", criarUsuarioExplicito("Pedro", 28));

console.log("\n=== 4. ARROW FUNCTIONS COM ARRAYS ===\n");

const numeros = [1, 2, 3, 4, 5];

// .map() - Transforma cada elemento
const numerosDobrados = numeros.map((numero) => numero * 2);
console.log("Números dobrados:", numerosDobrados);

// .filter() - Filtra elementos
const numerosPares = numeros.filter((numero) => numero % 2 === 0);
console.log("Números pares:", numerosPares);

// .forEach() - Itera sobre elementos (não retorna nada)
console.log("Iterando com forEach:");
numeros.forEach((numero) => console.log(`  Número: ${numero}`));

// .find() - Encontra o primeiro elemento que satisfaz a condição
const primeiroPar = numeros.find((numero) => numero % 2 === 0);
console.log("Primeiro par:", primeiroPar);

// .reduce() - Reduz o array a um único valor
const soma = numeros.reduce((acumulador, numero) => acumulador + numero, 0);
console.log("Soma de todos:", soma);

console.log("\n=== 5. ARROW FUNCTIONS COM OBJETOS ===\n");

const pessoas = [
  { nome: "Ana", idade: 25 },
  { nome: "Bruno", idade: 30 },
  { nome: "Carlos", idade: 22 },
];

// Extrair apenas os nomes
const nomes = pessoas.map((pessoa) => pessoa.nome);
console.log("Nomes:", nomes);

// Filtrar pessoas com mais de 25 anos
const maioresDe25 = pessoas.filter((pessoa) => pessoa.idade > 25);
console.log("Maiores de 25:", maioresDe25);

// Encontrar pessoa por nome
const encontrada = pessoas.find((pessoa) => pessoa.nome === "Bruno");
console.log("Pessoa encontrada:", encontrada);

console.log("\n=== 6. ARROW FUNCTIONS COMO CALLBACKS ===\n");

// setTimeout com função tradicional
setTimeout(function () {
  console.log("Timeout tradicional executado");
}, 100);

// setTimeout com Arrow Function (mais limpo)
setTimeout(() => {
  console.log("Timeout com Arrow Function executado");
}, 200);

// Event listeners (exemplo conceitual)
// button.addEventListener('click', () => console.log('Botão clicado!'));

console.log("\n=== 7. ARROW FUNCTIONS COM MÚLTIPLAS LINHAS ===\n");

// Quando há múltiplas linhas, chaves e return são obrigatórios
const processarDados = (dados) => {
  const limpos = dados.trim();
  const maiusculos = limpos.toUpperCase();
  return `Processado: ${maiusculos}`;
};

console.log(processarDados("  javascript é incrível  "));

console.log("\n=== 8. COMPARAÇÃO: TRADICIONAL vs ARROW ===\n");

// Exemplo prático: calcular área de retângulo
function calcularAreaTradicional(largura, altura) {
  return largura * altura;
}

const calcularAreaArrow = (largura, altura) => largura * altura;

console.log("Área tradicional:", calcularAreaTradicional(10, 5));
console.log("Área arrow:", calcularAreaArrow(10, 5));

console.log("\n=== 9. DESAFIO PRÁTICO ===\n");

const produtos = [
  { nome: "Notebook", preco: 2500 },
  { nome: "Mouse", preco: 50 },
  { nome: "Teclado", preco: 150 },
  { nome: "Monitor", preco: 800 },
];

// Desafio 1: Criar array apenas com nomes dos produtos
const nomesProdutos = produtos.map((produto) => produto.nome);
console.log("Nomes dos produtos:", nomesProdutos);

// Desafio 2: Filtrar produtos acima de R$ 200
const produtosCaros = produtos.filter((produto) => produto.preco > 200);
console.log("Produtos acima de R$ 200:", produtosCaros);

// Desafio 3: Calcular o total de todos os produtos
const total = produtos.reduce((soma, produto) => soma + produto.preco, 0);
console.log("Total:", total);

// Desafio 4: Aplicar desconto de 10% em todos os produtos
const produtosComDesconto = produtos.map((produto) => ({
  nome: produto.nome,
  preco: produto.preco * 0.9,
}));
console.log("Produtos com 10% de desconto:", produtosComDesconto);

console.log("\n=== 10. DICA IMPORTANTE: THIS ===\n");
console.log("Arrow Functions NÃO têm seu próprio 'this'");
console.log("Elas herdam o 'this' do contexto onde foram criadas");
console.log("Isso é útil em callbacks, mas cuidado em métodos de objetos!");

// Exemplo conceitual:
const objeto = {
  nome: "Teste",
  // Método tradicional - tem seu próprio 'this'
  metodoTradicional: function () {
    console.log("Tradicional this:", this.nome);
  },
  // Arrow Function - herda 'this' do escopo externo
  metodoArrow: () => {
    console.log("Arrow this:", this.nome); // undefined (não funciona como esperado)
  },
};

objeto.metodoTradicional();
objeto.metodoArrow();

console.log("\n=== FIM DO ESTUDO ===");
console.log("\nPróximos passos:");
console.log("1. Experimente modificar os exemplos");
console.log("2. Crie suas próprias arrow functions");
console.log("3. Pratique com arrays reais do seu projeto");
