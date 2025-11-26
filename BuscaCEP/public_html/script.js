// Função auxiliar para manipular o feedback de erro do CEP
function setCepFeedback(message, isValid) {
    const cepInput = document.getElementById('cep');
    const feedbackDiv = document.getElementById('cepFeedback');

    feedbackDiv.textContent = message;
    
    // Remove as classes de feedback e adiciona a correta
    cepInput.classList.remove('is-invalid', 'is-valid');
    feedbackDiv.classList.remove('d-block', 'd-none');

    if (!isValid) {
        cepInput.classList.add('is-invalid');
        feedbackDiv.classList.add('d-block');
    } else {
        cepInput.classList.add('is-valid');
        feedbackDiv.classList.add('d-none'); // Esconde se for válido
    }
}

// Função para limpar os campos de endereço
function clearAddressFields() {
    document.getElementById('logradouro').value = '';
    document.getElementById('bairro').value = '';
    document.getElementById('cidade').value = '';
    document.getElementById('estado').value = '';
}

// Função para buscar o endereço ao preencher o campo CEP
document.getElementById('cep').addEventListener('blur', function() {
    // Obtém o valor do CEP inserido (já só com números devido ao oninput no HTML)
    const cep = document.getElementById('cep').value; 

    clearAddressFields(); // Limpa os campos antes de uma nova busca

    // Verifica se o CEP tem exatamente 8 dígitos
    if (cep.length !== 8) {
        if (cep.length > 0) {
            setCepFeedback('O CEP deve ter 8 dígitos.', false);
        } else {
            // Se o campo estiver vazio, apenas limpa o feedback
            setCepFeedback('', true); 
        }
        return;
    }

    // Limpa o feedback de erro anterior (se houver)
    setCepFeedback('', true);

    // URL para realizar a requisição à API ViaCEP (ViaCEP é citada nas referências)
    const url = `https://viacep.com.br/ws/${cep}/json/`;

    // Realiza a requisição para a API ViaCEP
    fetch(url)
        .then(response => response.json()) // Converte a resposta para JSON
        .then(data => {
            // Verifica se o CEP retornou um erro
            if (data.erro) {
                setCepFeedback('CEP não encontrado.', false);
                return;
            }

            // Preenche os campos com os dados retornados pela API
            document.getElementById('logradouro').value = data.logradouro || 'Não disponível';
            document.getElementById('bairro').value = data.bairro || 'Não disponível';
            document.getElementById('cidade').value = data.localidade || 'Não disponível';
            document.getElementById('estado').value = data.uf || 'Não disponível';
            
            setCepFeedback('CEP encontrado com sucesso!', true); // Opcional: feedback de sucesso
        })
        .catch(error => {
            setCepFeedback('Erro ao buscar o CEP. Tente novamente.', false);
            console.error('Erro na requisição ViaCEP:', error);
        });
});

// Lógica para enviar o formulário
document.getElementById('addressForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio tradicional do formulário

    // Remove qualquer feedback de erro anterior
    setCepFeedback('', true);

    // Usa o recurso de Toasts do Bootstrap para uma mensagem de sucesso mais elegante
    const successToastEl = document.getElementById('successToast');
    if (successToastEl) {
        const successToast = new bootstrap.Toast(successToastEl);
        successToast.show();
    } else {
        // Fallback se o Toast não for implementado no HTML
        alert('Endereço cadastrado com sucesso!');
    }
    
    // Lógica real de envio de dados viria aqui...
    
    // Opcional: resetar formulário
    // event.target.reset();
});

// Adiciona o Toast de sucesso ao corpo do documento (poderia estar no HTML, mas colocamos aqui para fins de exemplo)
document.addEventListener('DOMContentLoaded', () => {
    const toastHtml = `
    <div class="toast-container position-fixed bottom-0 end-0 p-3">
        <div id="successToast" class="toast" role="alert" aria-live="assertive" aria-atomic="true" data-bs-delay="5000">
            <div class="toast-header bg-success text-white">
                <strong class="me-auto">Sucesso!</strong>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
            <div class="toast-body">
                Endereço cadastrado com sucesso!
            </div>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', toastHtml);
});