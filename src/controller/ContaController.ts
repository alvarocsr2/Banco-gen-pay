import { Conta } from "../model/Conta";
import { ContaRepository } from "../repository/ContaRepository";
import { colors } from "../util/Colors";

export class ContaController implements ContaRepository {
  
    private _listaContas = new Array<Conta>();

  public numero: number = 0;

  // Métodos do CRUD
  procurarPorNumero(numero: number): void {
   const buscaConta = this.buscarNoArray(numero) ;
    
   if(buscaConta !== null)
        buscaConta.visualizar();
    else
        console.log(colors.fg.red, "\nConta não Encontrada !", colors.reset);
}
  listarTodas(): void {
    for (let conta of this._listaContas) {
      conta.visualizar();
    }
  }
  cadastrar(conta: Conta): void {
    this._listaContas.push(conta);
    console.log(colors.fg.green,`A Conta número ${conta.numero} foi cadastrada com sucesso ! `, colors.reset);
  }
  atualizar(conta: Conta): void {
    const buscaConta = this.buscarNoArray(conta.numero);
    
    if(buscaConta !== null){
       this._listaContas[this._listaContas.indexOf(buscaConta)]
       console.log(colors.fg.green, `\n A conta número ${conta.numero} foi Atualizada com Sucesso!`, colors.reset); 
    }
        else console.log(colors.fg.red, "\n Conta não Encontrada !", colors.reset);

}
  deletar(numero: number): void {
   const buscaConta = this.buscarNoArray(numero);

        if(buscaConta !== null){
            this._listaContas.splice(this._listaContas.indexOf(buscaConta), 1);
            console.log(colors.fg.green, `\n A conta número ${numero} foi Deletada com Sucesso!`, colors.reset);
        }else 
            console.log(colors.fg.red, "\n Conta não Encontrada !", colors.reset);
  }


  // Métodos Bancários
  sacar(numero: number, valor: number): void {
    throw new Error("Method not implemented.");
  }
  depositar(numero: number, valor: number): void {
    throw new Error("Method not implemented.");
  }
  transferir(numeroOrigem: number, numeroDestino: number, valor: number): void {
    throw new Error("Method not implemented.");
  }
  // Métodos Auxiliares

  public gerarNumero(): number {
    return ++this.numero;
  }
  public buscarNoArray(numero: number): Conta | null {
    for (let conta of this._listaContas){
        if (conta.numero === numero)
            return conta
    }
    return null;
  }
}
