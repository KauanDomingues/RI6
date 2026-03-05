import Calculo from "./Calculo"

export default class Bhaskara extends Calculo {
    calcular(num1: number, num2: number, num3: number): number[] {
        let delta = (num2**2) - 4 * num1 * num3
        if(delta < 0){
            return []
        }
        let x1 = (-num2 + delta**(1/2))/(2*num1)
        let x2 = (-num2 - delta**(1/2))/(2*num1)
        return [x1, x2]
    }
}