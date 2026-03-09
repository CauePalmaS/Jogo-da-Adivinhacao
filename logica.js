var numeroAleatorio = Math.floor(Math.random() * 100) + 1;
var ganhou = false;

var tentativas = 10;
var tentativasFinais = tentativas;
document.getElementById("tentativasRestantes").textContent = "Tentativas restantes: " + tentativas;

function sortearNumero() {
    numeroAleatorio = Math.floor(Math.random() * 100) + 1;
    tentativas = 10;
    document.getElementById("tentativasRestantes").textContent = "Tentativas restantes: " + tentativas;
    document.getElementById("dica").textContent = "";
    document.getElementById("resultado").textContent = "";
    ganhou = false;
}

function chute() {
    let palpite = parseInt(document.getElementById("palpite").value);
    //ver se o cara ja ganhou
    if (ganhou == false) {
        //ver se o palpite e valido
        if (palpite >= 1 && palpite <= 100) {
            //ver se as tentativas n acabaram
            if (tentativas > 0) {
                //ver se ele ganha ou o jogo continua
                if (palpite === numeroAleatorio) {
                    document.getElementById("resultado").textContent = "Voce acertou o numero em " + (tentativasFinais - tentativas + 1) + " tentativas!!";
                    document.getElementById("dica").textContent = "";
                    ganhou = true;
                } else if (palpite < numeroAleatorio) {
                    document.getElementById("dica").textContent = "O numero secreto é maior";
                } else if (palpite > numeroAleatorio) {
                    document.getElementById("dica").textContent = "O numero secreto é menor";
                }
                tentativas--;
            } else {
                document.getElementById("resultado").textContent = "Você perdeu! O número secreto era " + numeroAleatorio;
            }

            document.getElementById("palpite").value = "";

        } else {
            document.getElementById("dica").textContent = "Numero invalido, digite um numero entre 1 e 100!!";
        }

        document.getElementById("tentativasRestantes").textContent = "Tentativas restantes: " + tentativas;

    } else {
        document.getElementById("resultado").textContent = "Voce ja ganhou, sorteie um novo numero para jogar novamente!!";
        document.getElementById("tentativasRestantes").textContent = "";
        document.getElementById("dica").textContent = "";
    }
}