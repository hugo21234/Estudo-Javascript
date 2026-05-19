const numero = Number(prompt("Digite um número: "));
const numeroTitulo = document.getElementById("numero-titulo");
const texto = document.getElementById("texto");
const texto2 = document.getElementById("texto2");
const texto3 = document.getElementById("texto3");
const texto4 = document.getElementById("texto4");


numeroTitulo.innerHTML = numero;
texto.innerHTML = `<p>raiz quadradada de ${Math.sqrt(numero)}</p>`
texto2.innerHTML = `<p> ${numero} é ${Number.isInteger(numero)}</p>`
texto3.innerHTML = `<p>é NaN: ${Number.isNaN(numero)}</p>`
texto4.innerHTML = `<p>arredondando para baixo: ${Math.floor(numero)}</p>`
texto5.innerHTML = `<p>arredondando para cima: ${Math.ceil(numero)}</p>`
