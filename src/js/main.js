// --- src/js/main.js ---
// Contém scripts globais como o seletor de tema e o sistema de toasts.

// MENSAGEM DE DEPURACAO: Verifica se o arquivo foi carregado.
console.log("Arquivo main.js foi carregado com sucesso.");

const JornadaDouradaApp = {
    
    iniciar: function() {
        // MENSAGEM DE DEPURACAO: Verifica se o método iniciar foi chamado.
        console.log("JornadaDouradaApp.iniciar() foi chamado.");
        this.configurarSeletorDeTema();
    },

    configurarSeletorDeTema: function() {
        // MENSAGEM DE DEPURACAO: Verifica se o método de configurar o tema foi chamado.
        console.log("Procurando pelo botão de tema...");
        const botaoAlternarTema = document.querySelector('#botaoAlternarTema');
    
        if (botaoAlternarTema) { 
            console.log("✅ Botão de tema encontrado!");
            const iconeTema = botaoAlternarTema.querySelector('i');

            const aplicarTema = (tema) => {
                document.documentElement.setAttribute('data-theme', tema);
                if (iconeTema) {
                    iconeTema.className = tema === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
                }
            };

            const temaSalvo = localStorage.getItem('tema');
            aplicarTema(temaSalvo || 'light');

            botaoAlternarTema.addEventListener('click', () => {
                let novoTema = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
                aplicarTema(novoTema);
                localStorage.setItem('tema', novoTema);
                console.log("Tema alterado para:", novoTema);
            });
        } else {
            console.error("❌ Botão de tema com id '#botaoAlternarTema' NÃO foi encontrado no HTML.");
        }
    },

    mostrarToast: function(mensagem, tipo = 'aviso') {
        // MENSAGEM DE DEPURACAO: Loga cada tentativa de mostrar um toast.
        console.log(`Tentando mostrar toast: (Tipo: ${tipo}) "${mensagem}"`);
        const containerToast = document.querySelector('#containerToast');
        
        if (!containerToast) {
            console.error("❌ Elemento #containerToast não encontrado. O toast não pode ser exibido.");
            return; 
        }

        const elementoToast = document.createElement('div');
        elementoToast.className = `toast ${tipo}`;
        elementoToast.textContent = mensagem;
        containerToast.appendChild(elementoToast);

        setTimeout(() => {
            elementoToast.style.animation = 'deslizarParaFora 0.5s forwards';
            elementoToast.addEventListener('animationend', () => elementoToast.remove());
        }, 4000);
    }
};

window.mostrarToast = JornadaDouradaApp.mostrarToast;

document.addEventListener('DOMContentLoaded', () => {
    // MENSAGEM DE DEPURACAO: Confirma que o evento de carregamento da página foi disparado.
    console.log("Evento 'DOMContentLoaded' disparado. Iniciando o app.");
    JornadaDouradaApp.iniciar();
});

