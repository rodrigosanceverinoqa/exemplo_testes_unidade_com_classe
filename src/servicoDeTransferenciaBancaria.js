export default class ServicoDeTransferenciaBancaria {
    #transferencias // Propriedade Privada

    constructor() { // Primeiro método a ser executado quando usar a Classe
        this.#transferencias = [];
    }

    transferir(de, para, valor) { // Método
        this.#transferencias.push({
            remetente: de,
            destinatario: para,
            valorTransferencia: valor
        });
    }

    consultar() {
        return this.#transferencias;
    }
}