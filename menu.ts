import leia = require("readline-sync");
import { colors } from './src/util/Colors';
import { Input } from "./src/util/Input";
import { ContaCorrente } from "./src/model/ContaCorrente";
import { ContaPoupanca } from "./src/model/ContaPoupanca";

export function main (){

let opcao: number;






const cp1 = new ContaPoupanca(2, 4002, "Álvaro",2, 10000,"28/02/2002"); 
cp1.visualizar();
 console.log("Sacar 1000,00: ", cp1.sacar(1000.00));
    console.log("Sacar 200000.00:", cp1.sacar(200000.00))

 cp1.depositar(500.00);
    cp1.visualizar();

  // Testes da Classe ContaCorrente

    const cc1 = new ContaCorrente(2, 5678, "Bianca", 1,200000.00, 2000.00);
    cc1.visualizar();

    //Testes do método sacar - Concta Corrente
    console.log("Sacar 1000,00: ", cc1.sacar(1000.00));
    console.log("Sacar 200000.00:", cc1.sacar(200000.00))

    // Testes do método Depositar - Conta Poupança
    cc1.depositar(500.00);
    cc1.visualizar();

while (true) {

  console.log("*****************************************************");
  console.log("                                                     ");
  console.log("                GenPay Solucoes LTDA                 ");
  console.log("                                                     ");
  console.log("*****************************************************");
  console.log("                                                     ");
  console.log("            1 - Criar Conta                          ");
  console.log("            2 - Listar todas as Contas               ");
  console.log("            3 - Buscar Conta por Numero              ");
  console.log("            4 - Atualizar Dados da Conta             ");
  console.log("            5 - Apagar Conta                         ");
  console.log("            6 - Sacar                                ");
  console.log("            7 - Depositar                            ");
  console.log("            8 - Transferir valores entre Contas      ");
  console.log("            0 - Sair                                 ");
  console.log("                                                     ");
  console.log("*****************************************************");
  console.log("                                                     ");
console.log("Qual operação você deseja realizar ? \n")
  opcao = Input.questionInt("");

  if (opcao === 0) {  sobre();  process.exit(0);  }

  switch (opcao) {
    case 1:
      console.log("Voce escolheu a opção de criar conta ");
      
      const conta = Input.questionInt("");
      break;

    case 2:
        console.log("")
      break;
    case 3:
      break;
    case 4:
      break;
    case 5:
      break;
    case 6:
      break;
    case 7:
      break;

    case 8:
      leia.question("Escolha a conta de destino que deseja transferir");
      break;
    default: console.log("Operacao Invalida !"),process.exit();
  }
  function sobre(): void {
    console.log("Operação Finalizada ! \n ")
  console.log(" \n Desenvolvido por Álvaro César Maximiano. All rights reserved ™");
  console.log("            CONTATO : * alvarocesarmm7@gmail.com * ");
  console.log("            GITHUB: https://.github.com/alvarocsr2/");
}

  function keyPress(): void {
    console.log(colors.reset,"\nPressione enter para continuar...");
    Input.prompt();
}
}}
main();
