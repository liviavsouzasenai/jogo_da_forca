
let palavras = [
    "livia",
    "hipopótamo",
    "leão",
    "jaca",
    "lantejola",
    "sephora",
    "javascript",
    "body",
    "computador",
    "joaninha",
    "juba",
    "celular",
    "museu",
    "napoleão"
];

let palavraSecreta = "";
let palavraOculta = [];
let tentativasRestantes = 6;
let letrasErradas = [];

let partes = [
    "cabeca",
    "corpo",
    "bracoEsq",
    "bracoDir",
    "pernaEsq",
    "pernaDir"
];

let palavra = document.querySelector("#palavra");
let telaTentativas = document.querySelector("#tentativas");
let telaDescartados = document.querySelector("#descartados");
let campoDigito = document.querySelector("#campo-digito");
let btnTestar = document.querySelector("#btn-testar");
let btnReiniciar = document.querySelector("#btn-reiniciar");
let statusMensagem = document.querySelector("#status");

btnTestar.addEventListener("click", testarLetra);
btnReiniciar.addEventListener("click", iniciarJogo);

function iniciarJogo() {

    palavraSecreta = palavras[
        Math.floor(Math.random() * palavras.length)
    ];

    palavraOculta = [];

    for (let i = 0; i < palavraSecreta.length; i++) {
        palavraOculta.push("_");
    }

    tentativasRestantes = 6;
    letrasErradas = [];

    palavra.innerHTML = palavraOculta.join(" ");
    telaTentativas.innerHTML = tentativasRestantes;
    telaDescartados.innerHTML = "";
    statusMensagem.innerHTML = "";

    campoDigito.value = "";
    campoDigito.disabled = false;
    btnTestar.disabled = false;

    partes.forEach(function(parte) {
        document.querySelector("#" + parte).style.display = "none";
    });

    campoDigito.focus();
}

function testarLetra() {

    let letra = campoDigito.value.toLowerCase();
    campoDigito.value = "";
    campoDigito.focus();

    if (letra == "") {
        return;
    }

    if (letrasErradas.includes(letra) || palavraOculta.includes(letra)) {
        return;
    }

    let encontrou = false;

    for (let i = 0; i < palavraSecreta.length; i++) {

        if (palavraSecreta[i] == letra) {
            palavraOculta[i] = letra;
            encontrou = true;
        }
    }

    if (encontrou) {

        palavra.innerHTML = palavraOculta.join(" ");

    } else {

        tentativasRestantes--;
        letrasErradas.push(letra);

        telaTentativas.innerHTML = tentativasRestantes;
        telaDescartados.innerHTML = letrasErradas.join(", ");

        let parteAtual = 6 - tentativasRestantes;

        document.querySelector(
            "#" + partes[parteAtual - 1]
        ).style.display = "block";
    }

    if (tentativasRestantes == 0) {

        statusMensagem.innerHTML =
            "Fim de jogo! A palavra era: " + palavraSecreta;

        finalizarJogo();

    } else if (!palavraOculta.includes("_")) {

        statusMensagem.innerHTML = "Parabéns! Você acertou a palavra!";

        finalizarJogo();
    }
}

function finalizarJogo() {
    campoDigito.disabled = true;
    btnTestar.disabled = true;
}

iniciarJogo();
