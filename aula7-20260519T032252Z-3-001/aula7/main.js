const form = document.querySelector('.form');

form.addEventListener('submit', function(e) {

    e.preventDefault();
    const inputPeso = e.target.querySelector('#peso');
    const inputAltura = e.target.querySelector('#altura')

    const peso = Number(inputPeso.value);
    const altura = Number(inputAltura.value)

    if(!peso){
        setResultado('Peso Inválido', false);
        return;
    }
  if(!altura){
        setResultado('altura Inválido', false);
        return;
    }

    const imc = getImc(peso, altura);
    const NivelImc = getNivelImc(imc);
    const msg = `Seu Imc é ${imc}(${NivelImc}).`
    setResultado(msg,)
});

function getNivelImc(imc) {


    const nivel = ['abaixo do peso', 'Peso Normal', 'Sobrepose', 'Obesdidade1', 'Obesidade 2', 'Obesidade3']

    if(imc >= 39.9) return nivel [5];//se eu só tenho um linha de codigo n preciso de bloco'{}'
     if (imc >= 34.9) return nivel [4];
     if (imc >= 29.9) return nivel [3];
     if (imc >= 24.9) return nivel [2];
     if (imc >= 18.5) return nivel [1];
      if (imc < 18.5); return nivel [0];
    
}



function getImc(peso, altura){

    const imc = peso / (altura * altura);
    return imc.toFixed(2);

}




function criaP () {
    const p = document.createElement('div');
    return p;
    
}
    

function setResultado (msg, isValid) {
const resultado = document.querySelector('.calculo')
resultado.innerHTML = '';

const p = criaP();


p.innerHTML = msg;
resultado.appendChild(p);
}
    