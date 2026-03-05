export default class Mensagens {
    inicio = "Qual é número da operação desejada? [1: Soma, 2: Subtração , 3: Multiplicação, 4: Divisão, 5: Potenciação, 6: Radiciação, 7: Bhaskara]: "
    
    tresNumeros = "Para esta operação, digite três números: "
    doisNumeros = "Para esta operação, digite dois números: "
    
    erro = "Erro! Operação não reconhecida."

    resultado(num: number): string {
        return `O resultado é: ${num}`
    }
}