//const ePaisagem = (largura, altura) => largura >  altura;
//console.log(ePaisagem(1080,1920))

const fizzBuzz = (numero) => {
    if (typeof numero !== 'number' || Number.isNaN(numero));
    
    const div3 = numero % 3 ===0;
    const div5 = numero % 5 ===0;
    if (div3 && div5)
    return'FizzBuzz';
    if (div3)
        return'Fizz'
    if (div5)
        return 'Buzz'    
 return numero;
    }

for (let n = 0; n <= 100; n++){


    console.log(n, fizzBuzz(n));
}

