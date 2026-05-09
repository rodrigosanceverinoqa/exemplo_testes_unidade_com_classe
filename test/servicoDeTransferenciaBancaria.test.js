import ServicoDeTransferenciaBancaria from "../src/servicoDeTransferenciaBancaria.js";
import assert from 'node:assert';

describe('Classe de Serviço de Transferência Bancária', () => {
    it('Validar que a transferencia é adicionada na lista de transferencias', function () {
        const servico = new ServicoDeTransferenciaBancaria()

        servico.transferir('Julio', 'Vanessa', 100.00);
        const transferencias = servico.consultar();
        const minhaTransferencia = transferencias.at(-1)

        assert.equal(minhaTransferencia.remetente, 'Julio')
        assert.equal(minhaTransferencia.destinatario, 'Vanessa')
        assert.equal(minhaTransferencia.valorTransferencia, 100.00)
    })
})