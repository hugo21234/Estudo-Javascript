const nome = 'Hugo';
const sobrenome =  'Figueiredo';
const alturaEmCm = 1.92;
const peso = 90;
const idade = 18;

let imc =  peso / (alturaEmCm * alturaEmCm);
let anoDeNascimento = 2025 - idade;

console.log(`${nome} ${sobrenome} tem ${idade} anos, pesa ${peso} kg, nasceu em ${anoDeNascimento}, tem ${alturaEmCm} de altura e seu imc é de ${imc}`);