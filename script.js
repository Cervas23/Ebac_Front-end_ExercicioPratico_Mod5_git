function CalcularIMC() {

    //Entrada
    let valorPeso = Number(document.getElementById("valorPeso").value);
    let valorAltura = Number(document.getElementById("valorAltura").value);

    //Processamento
    let resultado = valorPeso / Math.pow(valorAltura, 2);

    //Saída
    document.getElementById("resultado").textContent = "Seu índice de Massa Corpórea é: " + resultado;

    if(resultado<16){
        document.getElementById("referencia").textContent = "Você está na classificação: Magreza grave"
    }else if(resultado>=16 && resultado<17){
        document.getElementById("referencia").textContent = "Você está na classificação: Magreza moderada"
    }else if(resultado>=17 && resultado<18.5){
        document.getElementById("referencia").textContent = "Você está na classificação: Magreza leve"
    }else if(resultado>=18.5 && resultado<25){
        document.getElementById("referencia").textContent = "Você está na classificação: Saudável"
    }else if(resultado>=25 && resultado<29){
        document.getElementById("referencia").textContent = "Você está na classificação: Sobrepeso"
    }else if(resultado>=30 && resultado<35){
        document.getElementById("referencia").textContent = "Você está na classificação: Obersidade Grau 1"
    }else if(resultado>=35 && resultado<40){
        document.getElementById("referencia").textContent = "Você está na classificação: Obersidade Grau 2"
    }else if(resultado>40){
        document.getElementById("referencia").textContent = "Você está na classificação: Obersidade Grau 3"
    }

}
