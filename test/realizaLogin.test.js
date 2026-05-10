import { realizarLogin } from '../src/realizalogin.js';
import assert from 'assert';


describe("Testando função de realizar login", function () {
    it("Deve realizar login com credenciais válidas", function () {
        const resultado = realizarLogin("maria@example.com", "senha456");
        assert.strictEqual(resultado, "Login realizado com sucesso! Bem-vindo(a), Maria!");
    });

    it("Deve retornar erro para email não encontrado", function () {
        const resultado = realizarLogin("inexistente@example.com", "qualquer123");
        assert.strictEqual(resultado, "Usuário não encontrado.");
    });

    it("Deve retornar erro para senha incorreta", function () {
        const resultado = realizarLogin("maria@example.com", "senhaErrada");
        assert.strictEqual(resultado, "Credenciais incorretas.");
    });

    it("Deve retornar aviso para usuário com credenciais expiradas", function () {
        const resultado = realizarLogin("joao@example.com", "senha123");
        assert.strictEqual(resultado, "Credenciais expiradas. Entre em contato com o administrador.");
    });
});