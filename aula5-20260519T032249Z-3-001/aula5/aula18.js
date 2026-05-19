function criaPessoa (nome,sobrenome,idade) {
    return {
        nome: nome,
        sobrenome: sobrenome,
        idade: idade
    }
}

const pessoa1 = criaPessoa('Humberto','Figueiredo',26);
const pessoa2 = criaPessoa('Maria','Oliveira',22);
const pessoa3 = criaPessoa('João','Silva',30);

console.log(pessoa1.nome,pessoa1.sobrenome,pessoa1.idade);
console.log(pessoa2.nome,pessoa2.sobrenome,pessoa2.idade);
console.log(pessoa3.nome,pessoa3.sobrenome,pessoa3.idade);