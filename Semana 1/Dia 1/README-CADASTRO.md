# 📋 Projeto: Cadastro de Pessoas - Prática de Arrow Functions

Este projeto é uma aplicação web prática que demonstra o uso de **Arrow Functions** em JavaScript, baseado nos conceitos aprendidos no arquivo `arrow-functions.js`.

## 🎯 Objetivo

Criar um sistema completo de cadastro de pessoas com filtros e estatísticas, utilizando extensivamente Arrow Functions e métodos de array como `map()`, `filter()`, `reduce()`, `find()`, e `forEach()`.

## 📁 Arquivos do Projeto

- **`cadastro-pessoas.html`** - Estrutura HTML do site
- **`cadastro-pessoas.css`** - Estilos e design moderno
- **`cadastro-pessoas.js`** - Lógica JavaScript usando Arrow Functions

## 🚀 Como Usar

1. Abra o arquivo `cadastro-pessoas.html` no seu navegador
2. O sistema já vem com 5 pessoas de exemplo cadastradas
3. Experimente as funcionalidades:
   - Cadastrar novas pessoas
   - Filtrar por nome, idade, cidade ou profissão
   - Ordenar por nome ou idade
   - Ver estatísticas em tempo real
   - Remover pessoas cadastradas

## ✨ Funcionalidades Implementadas

### 1. **Cadastro de Pessoas**
- Formulário para cadastrar nome, idade, cidade e profissão
- Validação de campos obrigatórios
- Feedback visual ao cadastrar

### 2. **Filtros e Buscas**
- **Buscar por Nome**: Busca parcial no nome (case-insensitive)
- **Filtrar por Idade**: Idade mínima e/ou máxima
- **Filtrar por Cidade**: Dropdown com todas as cidades cadastradas
- **Filtrar por Profissão**: Dropdown com todas as profissões cadastradas
- **Limpar Filtros**: Remove todos os filtros aplicados

### 3. **Ordenação**
- Ordenar por nome (alfabética)
- Ordenar por idade (crescente)

### 4. **Estatísticas em Tempo Real**
- Total de pessoas cadastradas
- Idade média (calculada com `reduce()`)
- Número de cidades únicas
- Número de profissões únicas

### 5. **Lista de Pessoas**
- Exibição em cards modernos
- Contador de resultados filtrados
- Botão para remover cada pessoa

## 📚 Conceitos de Arrow Functions Demonstrados

### Arrow Functions Básicas
```javascript
const criarPessoa = (nome, idade, cidade, profissao) => ({
    id: Date.now(),
    nome: nome.trim(),
    idade: parseInt(idade),
    cidade: cidade.trim(),
    profissão: profissao.trim()
});
```

### Arrow Functions com Arrays - `.map()`
```javascript
// Extrair cidades únicas
const cidades = [...new Set(pessoas.map((pessoa) => pessoa.cidade))];
```

### Arrow Functions com Arrays - `.filter()`
```javascript
// Filtrar por idade mínima
const resultado = pessoas.filter((pessoa) => pessoa.idade >= idadeMin);
```

### Arrow Functions com Arrays - `.reduce()`
```javascript
// Calcular idade média
const somaIdades = pessoas.reduce((soma, pessoa) => soma + pessoa.idade, 0);
```

### Arrow Functions com Arrays - `.forEach()`
```javascript
// Renderizar cada pessoa
pessoasFiltradas.forEach((pessoa) => {
    listaPessoas.appendChild(criarCardPessoa(pessoa));
});
```

### Arrow Functions como Callbacks
```javascript
// Event listeners
formCadastro.addEventListener('submit', (e) => {
    e.preventDefault();
    // código...
});
```

## 🎨 Design

- Interface moderna e responsiva
- Gradientes e animações suaves
- Cards interativos com hover effects
- Layout adaptável para mobile

## 💡 Próximos Passos para Estudo

1. **Experimente modificar o código**:
   - Adicione novos campos ao cadastro (ex: email, telefone)
   - Crie novos filtros (ex: filtrar por faixa etária)
   - Adicione mais estatísticas

2. **Pratique com Arrow Functions**:
   - Tente converter funções tradicionais em arrow functions
   - Experimente retorno implícito vs explícito
   - Teste diferentes formas de escrever callbacks

3. **Explore os métodos de array**:
   - Adicione funcionalidade de busca com `.find()`
   - Use `.some()` ou `.every()` para validações
   - Experimente `.sort()` com diferentes critérios

## 📝 Notas Importantes

- Os dados são armazenados apenas na memória (não persistem após recarregar a página)
- O projeto usa apenas JavaScript puro (sem frameworks)
- Todos os conceitos de Arrow Functions do arquivo `arrow-functions.js` estão sendo aplicados na prática

---

**Bom estudo! 🚀**
