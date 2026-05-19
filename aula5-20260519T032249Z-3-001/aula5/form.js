function meuEscopo() {
    const form = document.querySelector('.form'); //pegar o formulario  
    const resultado =  document.querySelector('.resultado'); //variavel de resultado
    const pessoas = []; //array vazio para guardar as pessoas

function receberEvento(evento) {
    evento.preventDefault(); // prevenir o comportamento padrão do formulário

    const nome = form.querySelector('.nome');
    const sobrenome = form.querySelector('.sobrenome');
    const altura = form.querySelector('.altura');
    const peso = form.querySelector('.peso');
// function dentro da function para pegar os dados do formulario

    pessoas.push({
        nome: nome.value,
        sobrenome: sobrenome.value,
        altura: altura.value,
        peso: peso.value
    });
    console.log(pessoas);
    //salvando pessoas no array

    resultado.innerHTML += `<p>${nome.value}, ${sobrenome.value}, ${altura.value}, ${peso.value}</p>`;

}

  form.addEventListener('submit', receberEvento);
}


meuEscopo();    