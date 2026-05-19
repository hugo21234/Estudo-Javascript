// (condição) ? -> 'valor verdadeiro' e : -> para 'valor falso';

const pontuaçãoUsuario= 1000;
const nivelUsuario = pontuaçãoUsuario >= 1000 ? 'Usuario VIP' : 'Usario normal;'

const corUsuario = 'rosa';
const corPadrao = corUsuario || 'Preta';

console.log(nivelUsuario, corPadrao);
