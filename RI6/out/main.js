"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
var bhaskara_1 = require("./bhaskara");
var soma_1 = require("./soma");
var multiplicacao_1 = require("./multiplicacao");
var subtracao_1 = require("./subtracao");
var divisao_1 = require("./divisao");
var potencia_1 = require("./potencia");
var radiciador_1 = require("./radiciador");
var iniciar = function () {
    var leitor = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    console.log("_____________________");
    console.log("____ CALCULADORA ____");
    console.log("[1] Soma");
    console.log("[2] Subtração");
    console.log("[3] Multiplicação");
    console.log("[4] Divisão");
    console.log("[5] Potenciação");
    console.log("[6] Radiciação");
    console.log("[7] Bhaskara");
    console.log("____________________________");
    leitor.question("Escolha a operação (1-7): ", function (opcaoStr) {
        var opcao = parseInt(opcaoStr);
        if (opcao === 7) {
            leitor.question("Digite o valor de a: ", function (aStr) {
                leitor.question("Digite o valor de b: ", function (bStr) {
                    leitor.question("Digite o valor de c: ", function (cStr) {
                        var a = parseFloat(aStr);
                        var b = parseFloat(bStr);
                        var c = parseFloat(cStr);
                        var resultado = (0, bhaskara_1.default)(a, b, c);
                        console.log("Resultado:", resultado);
                        leitor.close();
                    });
                });
            });
        }
        else {
            leitor.question("Digite o primeiro número: ", function (num1Str) {
                leitor.question("Digite o segundo número: ", function (num2Str) {
                    var num1 = parseFloat(num1Str);
                    var num2 = parseFloat(num2Str);
                    var resultado;
                    switch (opcao) {
                        case 1:
                            resultado = new soma_1.default().calcular(num1, num2);
                            break;
                        case 2:
                            resultado = new subtracao_1.default().calcular(num1, num2);
                            break;
                        case 3:
                            resultado = new multiplicacao_1.default().calcular(num1, num2);
                            break;
                        case 4:
                            resultado = new divisao_1.default().calcular(num1, num2);
                            break;
                        case 5:
                            resultado = new potencia_1.default().calcular(num1, num2);
                            break;
                        case 6:
                            resultado = new radiciador_1.default().calcular(num1, num2);
                            break;
                        default:
                            resultado = "Opção inválida!";
                    }
                    console.log("Resultado:", resultado);
                    leitor.close();
                });
            });
        }
    });
};
iniciar();
