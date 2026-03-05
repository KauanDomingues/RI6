import Calculo from "./Calculo"

export default class Radiciacao extends Calculo {
    calcular(num1: number, num2: number): number {
        return num1**(1/num2)
    }
}