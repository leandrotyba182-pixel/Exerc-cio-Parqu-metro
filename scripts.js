class Parquimetro {
    constructor(valor) {
        this.valor = valor;
    }

    calcularTempo() {
        let tempo = 0;
        let troco = 0;

        if (this.valor < 1) {
            return "Valor insuficiente";
        }

        if (this.valor >= 3) {
            tempo = 120;
            troco = this.valor - 3;
        } else if (this.valor >= 1.75) {
            tempo = 60;
            troco = this.valor - 1.75;
        } else if (this.valor >= 1) {
            tempo = 30;
            troco = this.valor - 1;
        }

        return `Tempo: ${tempo} minutos | Troco: R$ ${troco.toFixed(2)}`;
    }
}

// Função ligada ao botão
function calcular() {
    let valorInput = parseFloat(document.getElementById("valor").value);
    let resultado = document.getElementById("resultado");

    let parquimetro = new Parquimetro(valorInput);
    resultado.textContent = parquimetro.calcularTempo();
}