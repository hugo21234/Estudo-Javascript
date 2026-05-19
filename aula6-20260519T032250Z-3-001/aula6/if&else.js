const hora = 50;

if (hora >= 0 && hora <= 11) {
    console.log('bomdia')
    //tudo que for posto no colchetes ou seja dentro do bloco sera excutado pelo if
} else if (hora >= 12 && hora <= 17) {
    console.log('boa tarde')
}
else if (hora >= 18 && hora <= 23){
    console.log('boa noite')
}
else {
    console.log('hora invalida')
}