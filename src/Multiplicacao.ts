import Calculo from "./Calculo"

export default class Multiplicacao extends Calculo {
    calcular(num1: number, num2: number): number {
        return num1*num2
    }
}