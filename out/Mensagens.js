"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Mensagens {
    constructor() {
        this.inicio = "Qual é número da operação desejada? [1: Soma, 2: Subtração , 3: Multiplicação, 4: Divisão, 5: Potenciação, 6: Radiciação, 7: Bhaskara]: ";
        this.tresNumeros = "Para esta operação, digite três números: ";
        this.doisNumeros = "Para esta operação, digite dois números: ";
        this.erro = "Erro! Operação não reconhecida.";
    }
    resultado(num) {
        return `O resultado é: ${num}`;
    }
}
exports.default = Mensagens;
