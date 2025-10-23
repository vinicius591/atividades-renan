let peso = 150;
let altura = 1.72;
let imc = peso / altura ** 2;

if (imc < 18.5) {
    console.log("Você está abaixo do peso");
} else if (imc <= 24.9) {
    console.log("Peso normal");
} else if (imc < 30) {
    console.log("Acima do peso");
} else if (imc < 40){
    console.log("Obesidade grau 1");
}else {
    console.log("Obesidade 2");
}


