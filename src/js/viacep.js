// --- src/js/viacep.js ---
// Contém a lógica para interagir com a API ViaCEP e preencher o endereço no formulário de cadastro.

// Espera o DOM ser totalmente carregado para garantir que todos os elementos existam.
document.addEventListener('DOMContentLoaded', () => {
    // Seleciona todos os campos do formulário de endereço que vamos manipular.
    const campoCep = document.querySelector('#cep');
    const campoLogradouro = document.querySelector('#logradouro');
    const campoBairro = document.querySelector('#bairro');
    const campoCidade = document.querySelector('#cidade');
    const campoEstado = document.querySelector('#estado');
    const campoNumero = document.querySelector('#numero');

    // Função para limpar os campos de endereço. Útil para quando o CEP for inválido.
    const limparFormularioEndereco = () => {
        campoLogradouro.value = "";
        campoBairro.value = "";
        campoCidade.value = "";
        campoEstado.value = "";
    };

    // Função assíncrona para buscar o endereço na API.
    const buscarEndereco = async (cep) => {
        limparFormularioEndereco(); // Limpa o formulário antes de uma nova busca.

        // Expressão regular para validar o formato do CEP (exatamente 8 dígitos).
        const cepValido = /^[0-9]{8}$/;

        if (cepValido.test(cep)) {
            const url = `https://viacep.com.br/ws/${cep}/json/`;

            try {
                // 'await' pausa a execução aqui até a API responder.
                const resposta = await fetch(url);
                // 'await' de novo para converter a resposta para JSON.
                const dados = await resposta.json();

                if (dados.hasOwnProperty('erro')) {
                    // Se a API retornar um erro (CEP não encontrado), avisa no console.
                    console.error("CEP não encontrado.");
                    alert("CEP não encontrado. Verifique e tente novamente.");
                } else {
                    // Se deu tudo certo, preenche os campos com os dados recebidos.
                    campoLogradouro.value = dados.logradouro;
                    campoBairro.value = dados.bairro;
                    campoCidade.value = dados.localidade; // A API retorna 'localidade' para a cidade.
                    campoEstado.value = dados.uf; // E 'uf' para o estado.
                    campoNumero.focus(); // Move o cursor para o campo "Número", que é o próximo a ser preenchido.
                }
            } catch (erro) {
                console.error("Não foi possível buscar o CEP. Verifique sua conexão.", erro);
                alert("Não foi possível buscar o CEP. Verifique sua conexão.");
            }
        } else {
            console.error("Formato de CEP inválido.");
            alert("Formato de CEP inválido. Digite apenas 8 números.");
        }
    };

    // Adiciona o "ouvinte de evento" ao campo CEP.
    // O evento 'blur' é disparado quando o usuário clica fora do campo.
    if (campoCep) { // Garante que o script só rode se o campo CEP existir na página.
        campoCep.addEventListener('blur', (evento) => {
            // Pega o valor do CEP, removendo traços ou espaços.
            const cepDigitado = evento.target.value.replace(/\D/g, '');
            buscarEndereco(cepDigitado);
        });
    }
});
