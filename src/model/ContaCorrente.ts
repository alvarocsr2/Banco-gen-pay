import { Conta } from "./Conta";
import { colors } from "../util/Colors";

export class ContaCorrente extends Conta {
  // Atributos específicos de Conta Corrente
  private _limite: number;

  constructor(
    numero: number,
    agencia: number,
    titular: string,
    tipo: number,
    saldo: number,
    limite: number,
  ) {
    super(numero, agencia, titular, tipo, saldo);
    this._limite = limite;
  }

  /** Métodos GET e SET específicos da Classe contaCorrente
   * Getter limite
   * @return {number}
   */
  public get limite(): number {
    return this._limite;
  }

  /**
   * Setter limite
   * @param {number} value
   */
  public set limite(value: number) {
    this._limite = value;
  }

  // Método visualizar sobrescrito (polimorfismo)
  public visualizar(): void {
    super.visualizar();
    console.log(`Limite da Conta ${this._limite.toFixed(2)}`);
  }
  public sacar(valor: number): boolean {
    if (valor <= 0) {
      console.log(colors.fg.red, "O valor deve ser positivo", colors.reset);
      return false;
    }

    if (valor > this.saldo + this._limite) {
      console.log(colors.fg.red, "Saldo insuficiente!", colors.reset);
      return false;
    }

    this.saldo -= valor;
    return true;
  }
}
