const usuarios = [
    {
        id: 1,
        nome: "João",
        email: "joao@example.com",
        senha: "senha123",
        expirado: true
    },
    {
        id: 2,
        nome: "Maria",
        email: "maria@example.com",
        senha: "senha456",
        expirado: false
    }
]

function realizarLogin(email, senha) {
    let usuario = null;
    usuarios.forEach(u => {
        if (u.email === email) {
            usuario = u;
        }
    });


    if (!usuario) {
        return "Usuário não encontrado.";
    }

    if (usuario.senha !== senha) {
        return "Credenciais incorretas.";
    }

    if (usuario.expirado) {
        return "Credenciais expiradas. Entre em contato com o administrador.";
    }

    return `Login realizado com sucesso! Bem-vindo(a), ${usuario.nome}!`;
}

export { realizarLogin };