import leia = require("readline-sync");
import { colors } from './src/util/Colors';
import { Conta } from './src/model/Conta';

export function main (){

// let opcao: number;




const c1 = new Conta(1, 1234, "Sandro", 1,100000.00);


c1.visualizar();

//testes do método sacar
console.log("Sacar 100,00", c1.sacar(100.00));
console.log("Sacar 100,00", c1.sacar(2000000000.00));
console.log("SACAR 0.00", c1.sacar(0.00));

c1.visualizar();
//testes do método depositar
  console.log("Depositar -10.00:");
  c1.depositar(-10.00);

  console.log("Depositar 500.00")
  c1.depositar(500.00);

  c1.visualizar();

// while (true) {

//   console.log("*****************************************************");
//   console.log("                                                     ");
//   console.log("                GenPay Solucoes LTDA                 ");
//   console.log("                                                     ");
//   console.log("*****************************************************");
//   console.log("                                                     ");
//   console.log("            1 - Criar Conta                          ");
//   console.log("            2 - Listar todas as Contas               ");
//   console.log("            3 - Buscar Conta por Numero              ");
//   console.log("            4 - Atualizar Dados da Conta             ");
//   console.log("            5 - Apagar Conta                         ");
//   console.log("            6 - Sacar                                ");
//   console.log("            7 - Depositar                            ");
//   console.log("            8 - Transferir valores entre Contas      ");
//   console.log("            0 - Sair                                 ");
//   console.log("                                                     ");
//   console.log("*****************************************************");
//   console.log("                                                     ");

//   opcao = leia.questionInt("Qual operação você deseja realizar ? \n ");

//   // if (opcao === 0) {  sobre();  process.exit(0);  }

//   // switch (opcao) {
//   //   case 1:
//   //     console.log("Voce escolheu a opção de criar conta ");
//   //     const conta = leia.questionInt("Qual a identificação da conta ?");
//   //     break;

//   //   case 2:
//   //       console.log("")
//   //     break;
//   //   case 3:
//   //     break;
//   //   case 4:
//   //     break;
//   //   case 5:
//   //     break;
//   //   case 6:
//   //     break;
//   //   case 7:
//   //     break;

//   //   case 8:
//   //     leia.question("Escolha a conta de destino que deseja transferir");
//   //     break;
//   //   default: console.log("Operacao Invalida !")
//   // }
//   function sobre(): void {
//     console.log("Operação Finalizada ! \n ")
//   console.log(" \n Desenvolvido por Álvaro César Maximiano. All rights reserved ™");
//   console.log("CONTATO : * alvarocesarmm7@gmail.com * ");
//   console.log(" GITHUB: https://.github.com/alvarocsr2/");
// }

}
main();
