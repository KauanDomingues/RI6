"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Calculo_1 = __importDefault(require("./Calculo"));
class Bhaskara extends Calculo_1.default {
    calcular(num1, num2, num3) {
        let delta = (Math.pow(num2, 2)) - 4 * num1 * num3;
        if (delta < 0) {
            return [];
        }
        let x1 = (-num2 + Math.pow(delta, (1 / 2))) / (2 * num1);
        let x2 = (-num2 - Math.pow(delta, (1 / 2))) / (2 * num1);
        return [x1, x2];
    }
}
exports.default = Bhaskara;
