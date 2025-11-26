// main.js - Lógica para consumo da API ViaCEP
// Função para limpar os campos de endereço preenchidos pela API
function limparCamposEndereco() {
    document.getElementById('rua').value = "";
    document.getElementById('bairro').value = "";
    document.getElementById('cidade').value = "";
    document.getElementById('estado').value = "";
}

// Função para buscar o endereço
function buscarEndereco() {
    // 1. Obtém o valor do CEP e remove caracteres não numéricos
    // O JQuery não é estritamente necessário para essa parte, usamos JS nativo (fetch)
    const cep = document.getElementById('cep').value.replace(/\D/g, ''); 

    // Limpa os campos enquanto espera a resposta
    limparCamposEndereco();

    // 2. Validação básica de 8 dígitos
    if (cep.length !== 8) {
        // No contexto da Atividade 4, a validação mais robusta de campo fica no validation.js, 
        // mas é bom limpar o feedback aqui
        return; 
    }

    // URL da API ViaCEP
    const url = `https://viacep.com.br/ws/${cep}/json/`;

    // 3. Requisição usando a API Fetch
    fetch(url)
        .then(response => response.json())
        .then(dados => {
            if (!dados.erro) {
                // 4. Preenche os campos com os dados retornados
                document.getElementById('rua').value = dados.logradouro || '';
                document.getElementById('bairro').value = dados.bairro || '';
                document.getElementById('cidade').value = dados.localidade || '';
                document.getElementById('estado').value = dados.uf || '';
                
                // Move o foco para o campo Número
                document.getElementById('numero').focus();
            } else {
                // CEP não encontrado
                // No projeto final, validation.js pode exibir um erro mais amigável
                alert("CEP não encontrado. Digite o endereço manualmente.");
            }
        })
        .catch(error => {
            console.error("Erro na busca do CEP:", error);
            alert("Erro ao consultar a API. Tente novamente.");
        });
}

// Adiciona o evento de 'blur' (ao sair do campo) para disparar a busca
document.getElementById('cep').addEventListener('blur', buscarEndereco);