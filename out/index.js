"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline"));
const Mensagens_1 = __importDefault(require("./Mensagens"));
const Bhaskara_1 = __importDefault(require("./Bhaskara"));
const Soma_1 = __importDefault(require("./Soma"));
const Subtracao_1 = __importDefault(require("./Subtracao"));
const Multiplicacao_1 = __importDefault(require("./Multiplicacao"));
const Divisao_1 = __importDefault(require("./Divisao"));
const Potenciacao_1 = __importDefault(require("./Potenciacao"));
const Radiciacao_1 = __importDefault(require("./Radiciacao"));
let iniciar = () => {
    let leitor = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    let mensagens = new Mensagens_1.default();
    leitor.question(mensagens.inicio, (operacao) => {
        operacao = operacao.trim();
        let calculo;
        if (Number(operacao) < 1 || Number(operacao) > 7 || operacao.length > 1) {
            console.log(mensagens.erro);
            leitor.close();
            return;
        }
        if (operacao === "7") {
            leitor.question(mensagens.tresNumeros, (valores) => {
                let arrayValores = valores.split(' ');
                let num1 = Number(arrayValores[0]);
                let num2 = Number(arrayValores[1]);
                let num3 = Number(arrayValores[2]);
                let bhaskara = new Bhaskara_1.default();
                let resultado = bhaskara.calcular(num1, num2, num3);
                if (resultado.length === 0) {
                    console.log("Não há raízes reais, delta negativo para esses valores.");
                }
                else {
                    console.log(`As raízes são: ${resultado[0]} e ${resultado[1]}`);
                }
                leitor.close();
            });
        }
        else {
            leitor.question(mensagens.doisNumeros, (valores) => {
                let arrayValores = valores.split(" ");
                let num1 = Number(arrayValores[0]);
                let num2 = Number(arrayValores[1]);
                switch (operacao) {
                    case '1':
                        calculo = new Soma_1.default();
                        break;
                    case '2':
                        calculo = new Subtracao_1.default();
                        break;
                    case '3':
                        calculo = new Multiplicacao_1.default();
                        break;
                    case '4':
                        calculo = new Divisao_1.default();
                        break;
                    case '5':
                        calculo = new Potenciacao_1.default();
                        break;
                    case '6':
                        calculo = new Radiciacao_1.default();
                        break;
                    default:
                        console.log(mensagens.erro);
                        return;
                }
                if (calculo) {
                    console.log(mensagens.resultado(calculo.calcular(num1, num2)));
                }
            });
            leitor.close();
        }
    });
};
iniciar();
