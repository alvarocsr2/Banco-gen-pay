import { Conta } from "./Conta";
import { colors } from "../util/Colors";

export class ContaPoupanca extends Conta {
  private _data: number;

  constructor(
    numero: number,
    agencia: number,
    titular: string,
    tipo: number,
    saldo: number,
    data: number,
  ) {
    super(numero, agencia, titular, tipo, saldo);
    this._data = data;
  }

  /**
   * Getter data
   * @return {number}
   */
  public get data(): number {
    return this._data;
  }

  /**
   * Setter data
   * @param {number} value
   */
  public set data(value: number) {
    this._data = value;
  }

  public visualizar(): void {
    super.visualizar();
    console.log(`Data de nascimento do Titular: ${this._data}`);
  }

  
  public sacar(valor: number): boolean {
    if (valor > this.saldo) {
      console.log(colors.fg.red, "Saldo insuficiente", colors.reset);
      return false;
    }
    this.saldo -= valor;
    return true;
  }

  public depositar(valor: number): void {
    if (valor < -0)
      console.log(colors.fg.red, "O valor deve ser positivo", colors.reset);
    else this.saldo += valor;
  }
}
