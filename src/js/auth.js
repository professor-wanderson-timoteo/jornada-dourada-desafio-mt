// --- src/js/auth.js ---
// Gerencia o cadastro, login e estado de autenticação do usuário usando localStorage.

document.addEventListener('DOMContentLoaded', () => {
    const formularioCadastro = document.querySelector('#formularioCadastro');
    const formularioLogin = document.querySelector('#formularioLogin');

    // ===============================================
    // --- LÓGICA DE CADASTRO ---
    // ===============================================
    if (formularioCadastro) {
        formularioCadastro.addEventListener('submit', (evento) => {
            evento.preventDefault();

            const nomeCompleto = document.querySelector('#nomeCompleto').value;
            const email = document.querySelector('#email').value;
            const senha = document.querySelector('#senha').value;
            const confirmarSenha = document.querySelector('#confirmarSenha').value;
            const logradouro = document.querySelector('#logradouro').value;
            const cidade = document.querySelector('#cidade').value;

            if (senha !== confirmarSenha) {
                // CORRIGIDO: Usando toast no lugar do alert.
                window.mostrarToast("As senhas não coincidem!", "erro");
                return;
            }

            if(logradouro === "" || cidade === ""){
                window.mostrarToast("Por favor, preencha o CEP para buscar o endereço.", "aviso");
                return;
            }
            
            const cep = document.querySelector('#cep').value;
            const bairro = document.querySelector('#bairro').value;
            const numero = document.querySelector('#numero').value;
            const estado = document.querySelector('#estado').value;

            const novoUsuario = {
                id: Date.now(),
                nome: nomeCompleto,
                email: email,
                senha: senha,
                endereco: { cep, logradouro, bairro, numero, cidade, estado },
                pontuacaoMaxima: 0
            };

            const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
            const usuarioExistente = usuarios.find(usuario => usuario.email === email);

            if (usuarioExistente) {
                window.mostrarToast("Este e-mail já está em uso!", "erro");
                return;
            }

            usuarios.push(novoUsuario);
            localStorage.setItem('usuarios', JSON.stringify(usuarios));

            window.mostrarToast("Cadastro realizado com sucesso!", "sucesso");
            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500); 
        });
    }

    // ===============================================
    // --- LÓGICA DE LOGIN ---
    // ===============================================
    if (formularioLogin) {
        formularioLogin.addEventListener('submit', (evento) => {
            evento.preventDefault();

            const email = document.querySelector('#email').value;
            const senha = document.querySelector('#senha').value;

            // 1. Puxa a lista de usuários do localStorage.
            const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

            // 2. Procura por um usuário com o email fornecido.
            const usuarioEncontrado = usuarios.find(usuario => usuario.email === email);

            // 3. Valida se o usuário existe e se a senha está correta.
            if (usuarioEncontrado && usuarioEncontrado.senha === senha) {
                // Login bem-sucedido!
                window.mostrarToast(`Bem-vindo de volta, ${usuarioEncontrado.nome.split(' ')[0]}!`, "sucesso");
                
                // 4. Salva o usuário encontrado como "usuário logado" no localStorage.
                // Isso simula uma sessão de login.
                localStorage.setItem('usuarioLogado', JSON.stringify(usuarioEncontrado));

                setTimeout(() => {
                    // 5. Redireciona para a página do jogo.
                    window.location.href = "jogo.html";
                }, 1500);
            } else {
                // Falha no login.
                window.mostrarToast("E-mail ou senha incorretos!", "erro");
            }
        });
    }
});

