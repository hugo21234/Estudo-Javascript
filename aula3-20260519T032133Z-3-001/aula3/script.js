let num1 = prompt("Digite o primeiro número:");//usamos let pois nos permite mudar o valor de string para number coisa que com o const não da
let num2 = prompt("Digite o segundo número:");

num1 = Number(num1); // a conversão do inbox  que é gerada por prompt(confirm e etc) ele deve sempre ser convertido para o tipo desejado pois sempre retorna string
num2 = Number(num2);    

const soma = num1 + num2; //usamos const pois o valor de soma não vai mudar durante o código assim evitando erros somando no alert ou no console.log

alert(`A soma dos dois numeros é : ${soma}`);