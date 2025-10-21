
const gerarId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const formatarDinheiro = (valor) => `R$ ${Number(valor).toFixed(2)}`;

// ===== Exercício 1/2: Classe Funcionario (atributos, construtor, getters/setters, toString) =====
class Funcionario {
constructor(id, nome, idade, cargo, salario) {
this.id = id;
this.nome = nome;
this.idade = idade;
this.cargo = cargo;
this.salario = salario;
}
// getters
getId() { return this.id; }
getNome() { return this.nome; }
getIdade() { return this.idade; }
getCargo() { return this.cargo; }
getSalario() { return this.salario; }
// setters
setNome(novoNome) { this.nome = novoNome; }
setIdade(novaIdade) { this.idade = novaIdade; }
setCargo(novoCargo) { this.cargo = novoCargo; }
setSalario(novoSalario) { this.salario = novoSalario; }
// representação
toString() {
return `${this.nome} | ${this.cargo} | Idade: ${this.idade} | Salário: ${formatarDinheiro(this.salario)}`;
}
}

// ===== Estado em memória =====
let funcionarios = []; // array de objetos Funcionario
let idEmEdicao = null; // null = cadastrando, string = editando funcionário com esse id

// ===== Quando DOM estiver pronto =====
document.addEventListener('DOMContentLoaded', () => {
// Elementos
const formFuncionario = document.getElementById('formFuncionario');
const campoNome = document.getElementById('nomeFuncionario');
const campoIdade = document.getElementById('idadeFuncionario');
const campoCargo = document.getElementById('cargoFuncionario');
const campoSalario = document.getElementById('salarioFuncionario');

const buttonCadastrar = document.getElementById('buttonCadastrar');
const buttonCancelarEdicao = document.getElementById('buttonCancelarEdicao');

const corpoTabelaFuncionarios = document.getElementById('corpoTabelaFuncionarios');

const buttonSalarioMaior5000 = document.getElementById('buttonSalarioMaior5000');
const buttonMediaSalarial = document.getElementById('buttonMediaSalarial');
const buttonCargosUnicos = document.getElementById('buttonCargosUnicos');
const buttonNomesMaiusculos = document.getElementById('buttonNomesMaiusculos');
const saidaRelatorios = document.getElementById('saidaRelatorios');

// ===== Helpers =====
const limparFormulario = () => {
formFuncionario.reset();
idEmEdicao = null;
buttonCadastrar.textContent = 'Cadastrar';
buttonCancelarEdicao.style.display = 'none';
};

const preencherFormularioParaEdicao = (funcionario) => {
campoNome.value = funcionario.getNome();
campoIdade.value = funcionario.getIdade();
campoCargo.value = funcionario.getCargo();
campoSalario.value = funcionario.getSalario();
buttonCadastrar.textContent = 'Atualizar';
buttonCancelarEdicao.style.display = 'inline-block';
};

const renderizarTabela = () => {
if (funcionarios.length === 0) {
corpoTabelaFuncionarios.innerHTML = '<tr><td colspan="5">Nenhum funcionário cadastrado.</td></tr>';
return;
}
corpoTabelaFuncionarios.innerHTML = funcionarios.map((f) => `
<tr>
<td>${f.getNome()}</td>
<td>${f.getIdade()}</td>
<td>${f.getCargo()}</td>
<td>${formatarDinheiro(f.getSalario())}</td>
<td>
<button data-acao="editar" data-id="${f.getId()}">Editar</button>
<button data-acao="excluir" data-id="${f.getId()}">Excluir</button>
</td>
</tr>
`).join('');
};

// ===== Exercício 1/2/3: Eventos (funções anônimas + arrow functions) =====

// Cadastro/Atualização (arrow function)
formFuncionario.addEventListener('submit', (evento) => {
evento.preventDefault();

const nome = campoNome.value.trim();
const idade = Number(campoIdade.value);
const cargo = campoCargo.value.trim();
const salario = Number(campoSalario.value);

if (!nome || !cargo || Number.isNaN(idade) || Number.isNaN(salario)) {
alert('Preencha todos os campos corretamente.');
return;
}

if (idEmEdicao === null) {
// Cadastrar
const novo = new Funcionario(gerarId(), nome, idade, cargo, salario);
funcionarios.push(novo);
alert('Funcionário cadastrado!');
console.log('SALVAR:', novo.toString());
} else {
// Editar usando getters/setters
const funcionarioParaEditar = funcionarios.find((f) => f.getId() === idEmEdicao);
if (funcionarioParaEditar) {
funcionarioParaEditar.setNome(nome);
funcionarioParaEditar.setIdade(idade);
funcionarioParaEditar.setCargo(cargo);
funcionarioParaEditar.setSalario(salario);
alert('Funcionário atualizado!');
console.log('ATUALIZAR:', funcionarioParaEditar.toString());
}
}

limparFormulario();
renderizarTabela();
});

// Cancelar edição (arrow function)
buttonCancelarEdicao.addEventListener('click', () => {
limparFormulario();
console.log('Edição cancelada');
});

// Delegação na tabela (função anônima tradicional -> substituída por arrow)
// Antes (anônima tradicional):
// corpoTabelaFuncionarios.addEventListener('click', function (evento) { ... });
// Depois (arrow function):
corpoTabelaFuncionarios.addEventListener('click', (evento) => {
const alvo = evento.target;
const acao = alvo.getAttribute('data-acao');
const id = alvo.getAttribute('data-id');
if (!acao || !id) return;

if (acao === 'editar') {
const funcionario = funcionarios.find((f) => f.getId() === id);
if (!funcionario) return;
idEmEdicao = id;
preencherFormularioParaEdicao(funcionario);
console.log('EDITAR:', funcionario.toString());
}

if (acao === 'excluir') {
const funcionarioExcluido = funcionarios.find((f) => f.getId() === id);
funcionarios = funcionarios.filter((f) => f.getId() !== id); // arrow function
alert('Funcionário excluído!');
console.log('EXCLUIR:', funcionarioExcluido ? funcionarioExcluido.toString() : '');
if (idEmEdicao === id) limparFormulario();
renderizarTabela();
}
});

// ===== Exercício 4: Relatórios (map, filter, reduce, Set) =====
buttonSalarioMaior5000.addEventListener('click', () => {
const lista = funcionarios
.filter((f) => f.getSalario() > 5000) // filter
.map((f) => f.toString()); // map
saidaRelatorios.textContent = lista.length
? lista.join('\n')
: 'Nenhum funcionário com salário > R$ 5000.';
});

buttonMediaSalarial.addEventListener('click', () => {
if (funcionarios.length === 0) { saidaRelatorios.textContent = 'Sem funcionários.'; return; }
const soma = funcionarios.reduce((acc, f) => acc + f.getSalario(), 0); // reduce
const media = soma / funcionarios.length;
saidaRelatorios.textContent = `Média salarial: ${formatarDinheiro(media)}`;
});

buttonCargosUnicos.addEventListener('click', () => {
const cargos = funcionarios.map((f) => f.getCargo()); // map
const unicos = [...new Set(cargos)]; // Set para remover repetidos
saidaRelatorios.textContent = unicos.length
? `Cargos únicos:\n- ${unicos.join('\n- ')}`
: 'Sem cargos cadastrados.';
});

buttonNomesMaiusculos.addEventListener('click', () => {
const nomes = funcionarios.map((f) => f.getNome().toUpperCase()); // map
saidaRelatorios.textContent = nomes.length
? `Nomes em MAIÚSCULO:\n- ${nomes.join('\n- ')}`
: 'Sem nomes cadastrados.';
});

// Primeira renderização
renderizarTabela();
});
