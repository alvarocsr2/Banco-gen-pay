import { colors } from "./src/util/Colors";
import { Input } from "./src/util/Input";
import { ContaCorrente } from "./src/model/ContaCorrente";
import { ContaPoupanca } from "./src/model/ContaPoupanca";
import { ContaController } from "./src/controller/ContaController";
import { formatarMoeda } from "./src/util/Currency";
// Criar um Objeto Global da Classe ContaController
const contas = new ContaController();

// Criar um array contendo os tipos de conta
const tipoContas = ["Conta Corrente", "Conta Poupança"];


function keyPress(): void {
  console.log(colors.reset, "\nPressione enter para continuar...");
  Input.prompt();
}

export function main() {
  
  let opcao: number;




  while (true) {
      criarContasTeste();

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
    
    console.log("Qual operação você deseja realizar ? \n");
    opcao = Input.questionInt("");

    if(opcao === 0){
      console.log(colors.fg.greenstrong, "\n GenPay solucoes e realizações");
      sobre();
      console.log(colors.reset, "");
      process.exit(0);
    }

    switch (opcao) {
      case 1:

        
        console.log(colors.bg.black, colors.fg.green,
                    "========================")
        console.log("        Criar conta       ")
        console.log("========================== \n")
        criarConta();

        break;

        case 2:
        console.log(colors.bg.black, colors.fg.white,
                    "**************************")
        console.log("  LISTA DAS CONTAS ATIVAS ")
        console.log("*************************** \n", colors.reset)
            contas.listarTodas();
            keyPress();

        break;
        case 3:
        console.log(colors.bg.black, colors.fg.white,
                    "**************************")
        console.log("  BUSCAR CONTA POR NUMERO ")
        console.log("*************************** \n", colors.reset)

        keyPress();
        break;
        
        case 4:
        console.log(colors.bg.black, colors.fg.white,
                    "**************************")
        console.log("  ATUALIZAR DADOS DE CONTA ")
        console.log("*************************** \n", colors.reset)
        atualizarConta();

            keyPress();

        break;

        case 5:
        console.log(colors.bg.black, colors.fg.white,
                    "**************************")
        console.log("       APAGAR CONTA       ")
        console.log("*************************** \n", colors.reset)
        
        deletarContaPorNumero();

        keyPress();
        break;

        case 6:
        console.log(colors.bg.black, colors.fg.white,
                    "**************************")
        console.log("           SACAR          ")
        console.log("*************************** \n", colors.reset)
        console.log("Digite o numero da conta que deseja sacar:")
        
            keyPress();
        break;

        case 7:
        console.log(colors.bg.black, colors.fg.white,
                    "**************************")
        console.log("         DEPOSITAR         ")
        console.log("*************************** \n", colors.reset)
        console.log("Digite o numero da conta que deseja depositar:")
        
            keyPress();
        break;

        case 8:
        console.log(colors.bg.black, colors.fg.white,
                    "*****************************")
        console.log(" TRANSFERÊNCIA ENTRE CONTAS  ")
        console.log("****************************\n", colors.reset)
        console.log("De qual conta você deseja transferir")

        console.log("Qual conta que você deseja receber? ")

        keyPress();
        break;

        case 9:
            console.log(colors.bg.black, colors.fg.white,
                    "*****************************")
        console.log("     BUSCA PELO TITULAR      ")
        console.log("****************************\n", colors.reset)

        keyPress();
        break;
        
        case 0:
        sobre();
        process.exit(0);

        break;
      default:
        console.log("Operacao Invalida !");
    }

    /*Opção 1: Criar uma nova Conta*/

    function criarConta() {
      console.log("Digite o número da agência: ");
      const agencia = Input.questionInt("");

      console.log("Digite o nome do títular: ");
      const titular = Input.question("");

      console.log("Selecione o tipo de conta: ");
      const tipo = Input.keyInSelect(tipoContas, "", { cancel: false }) + 1;
      
      console.log("Digite o saldo inicial da conta: ");
      const saldo = Input.questionFloat("");

      switch (tipo) {
        case 1:
          console.log("Digite o limite da conta: ");
          const limite = Input.questionFloat("");
          contas.cadastrar(
            new ContaCorrente(
              contas.gerarNumero(),
              agencia,
              titular,
              tipo,
              saldo,
              limite,
            ),
          );
          break;
        case 2:
          console.log("Digite a data de nascimento: ");
          const data = Input.questionInt("");
          contas.cadastrar(
            new ContaPoupanca(
              contas.gerarNumero(),
              agencia,
              titular,
              tipo,
              saldo,
              data,
            ),
          );
          break;
      }
    }

      function deletarContaPorNumero(): void{

          console.log("Digite o número da conta: ");
          const numero = Input.questionInt("");

          contas.deletar(numero);

      }

      function atualizarConta(): void{

        console.log("Digite o número da conta: ");
        const numero = Input.questionInt("");

        const conta = contas.buscarNoArray(numero);

        if(conta !== null){

          //Guarda os valores atuais da conta
          let agencia: number = conta.agencia;
          let titular: string = conta.titular;
          const tipo: number = conta.tipo;
          let saldo: number = conta.saldo;

          //Atualização da Agência
          console.log(`\n Agência Atual: ${agencia}`);
          console.log("Digite o número da nova Agência \n (Pressione ENTER para mantter o valor atual");
          let entrada = Input.question("");

          agencia = entrada.trim() === "" ? agencia : parseInt(entrada);

          // Atulização da Títular
          console.log(`\n Nome do atual do títular: ${titular}`);
          console.log("Digite o novo nome do titular \n (Pressione ENTER para manter o valor atual)");
          entrada = Input.question("");

          titular = entrada.trim() === "" ? titular : entrada;

          // Atualização do Saldo
          console.log(`\n Saldo Atual: ${formatarMoeda(saldo)}`);
          console.log("Digite o valor do novo saldo \n (Pressione ENTER para manter o valor atual");
          saldo = Input.questionFloat("",{defaultInput : saldo});

          // saldo = entrada.trim() === "" ? saldo : parseFloat(entrada.replace(",", "."));

          // Atualização do Tipo
          switch(tipo){
            case 1: { //Conta Corrente
                /**
                 * Como o objeto 'conta' é do tipo genérico Conta, 
                 * precisamos converter o objeto (casting) para o tipo 
                 * ContaCorrente.
                 * Isso é necessário porque apenas a classe ContaCorrente 
                 * possui o atributo 'limite'.
                 * Após o casting, conseguimos acessar o atributo limite.
                 * O mesmo será feito com o atributo aniversario da classe
                 * ContPoupanca
                 */
               let limite: number = (conta as ContaCorrente).limite;

               //Atualização do limite

               console.log(`\n Limite Atual: ${formatarMoeda(limite)}`);
               console.log("Digite o valor do novo limite \n (Pressione Enter para manter o valor atual");
               let entrada = Input.question("");

               limite = entrada.trim() === "" ? limite : parseFloat(entrada.replace(",", "."));

               contas.atualizar(new ContaCorrente(
                numero , agencia, titular, tipo , saldo, limite));
                break;

          }case 2:{//Conta Poupança
            
            let data : number = (conta as ContaPoupanca).data;

            // Atualização do Aniversário
            console.log(`\n Aniversário Atual: ${data}`);
            console.log(`Digite a nova data atual \n (Pressione ENTER para manter o valor atual)`);
            let entrada = Input.question("");

            data = entrada.trim() === "" ? data : parseInt(entrada);
            
            contas.atualizar(new ContaPoupanca(numero,agencia,titular, tipo, saldo, data));
            break;

          }
        }




      }

    function sobre(): void {
      console.log("Operação Finalizada ! \n ");
      console.log(
        " \n Desenvolvido por Álvaro César Maximiano. All rights reserved ™",
      );
      console.log("            CONTATO : * alvarocesarmm7@gmail.com * ");
      console.log("            GITHUB: https://.github.com/alvarocsr2/");
    }
  }
  function criarContasTeste(): void{

    //instâncias da Classe ContaCorrente
    contas.cadastrar(new ContaCorrente(contas.gerarNumero(), 1234,'Amanda Magro', 1, 1000000.00, 100000));
    contas.cadastrar(new ContaCorrente(contas.gerarNumero(), 4589, 'João da Silva', 1, 1000.00, 100.00));

    //instâncias da classe ContaPoupança
    contas.cadastrar(new ContaPoupanca(contas.gerarNumero(), 5789, "Geana Almeida", 2, 10000, 10));
    contas.cadastrar(new ContaPoupanca(contas.gerarNumero(), 5880, 'Jean Lima', 2, 15000, 15));



  }
 function sobre(): void {
  console.log("Operação Finalizada ! \n ");
  console.log(
    " \n Desenvolvido por Álvaro César Maximiano. All rights reserved ™",
  );
  console.log("            CONTATO : * alvarocesarmm7@gmail.com * ");
  console.log("            GITHUB: https://.github.com/alvarocsr2/");
} 
}
}main();






