import * as readline from 'readline';
import Mensagens from './Mensagens';
import Bhaskara from './Bhaskara';
import Soma from './Soma';
import Subtracao from './Subtracao';
import Multiplicacao from './Multiplicacao';
import Divisao from './Divisao';
import Potenciacao from './Potenciacao';
import Radiciacao from './Radiciacao';
import Calculo from './Calculo';

let iniciar = () => {
    let leitor = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    })

    let mensagens = new Mensagens()

    leitor.question(mensagens.inicio, (operacao) => {
        operacao = operacao.trim()
        let calculo: any;

        if (Number(operacao) < 1 || Number(operacao) > 7 || operacao.length > 1) {
            console.log(mensagens.erro)
            leitor.close()
            return
        }

        if (operacao === "7") {
            leitor.question(mensagens.tresNumeros, (valores) => {
                let arrayValores = valores.split(' ')
                let num1 = Number(arrayValores[0])
                let num2 = Number(arrayValores[1])
                let num3 = Number(arrayValores[2])

                let bhaskara = new Bhaskara()

                let resultado = bhaskara.calcular(num1, num2, num3)
                if (resultado.length === 0) {
                    console.log("Não há raízes reais, delta negativo para esses valores.")
                } else {
                    console.log(`As raízes são: ${resultado[0]} e ${resultado[1]}`)
                }
                leitor.close()
            })
        } else {
            leitor.question(mensagens.doisNumeros, (valores) => {
                let arrayValores = valores.split(" ")
                let num1 = Number(arrayValores[0])
                let num2 = Number(arrayValores[1])

                switch (operacao) {
                    case '1':
                        calculo = new Soma()
                        break;
                    case '2':
                        calculo = new Subtracao()
                        break;
                    case '3':
                        calculo = new Multiplicacao()
                        break;
                    case '4':
                        calculo = new Divisao()
                        break;
                    case '5':
                        calculo = new Potenciacao()
                        break;
                    case '6':
                        calculo = new Radiciacao()
                        break;
                    default:
                        console.log(mensagens.erro)
                        return
                }

                if (calculo) {
                    console.log(mensagens.resultado(calculo.calcular(num1, num2)))
                }
            })
            leitor.close()
        }
    })
}

iniciar()