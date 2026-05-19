const form = document.querySelector(".login")
let dados = [];
resultado = document.querySelector(".resultado")

form.addEventListener('submit', function(e){

    e.preventDefault();
    const inputEmail = document.querySelector(".email");
    const inputSenha = document.querySelector(".senha");

    const email = inputEmail.value
    const senha = inputSenha.value

    if(!email.includes("@")){
        console.log('Email Invalido')
    return;
    }
    if(!senha.length >= 8) {
      console.log('Senha menor doque o esperado')
        return;
    }

    dados.push({email, senha})

    console.log(`Registro salvo: ${email} ${senha}`);
})