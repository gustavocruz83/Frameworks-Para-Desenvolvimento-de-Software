// validation.js - Lógica de validação usando JQuery

// Expressão Regular para validar o formato do e-mail
// Fonte: Implementação comum de validação de e-mail em JavaScript/JQuery.
const emailRegex = new RegExp(/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);

$(document).ready(function() {
    // 1. Validar e-mail ao sair do campo (blur)
    $('#email').on('blur', function() {
        const email = $(this).val();
        validarEmail(email, $(this));
    });

    // 2. Validar o formulário completo ao tentar submeter
    $('#cadastroForm').on('submit', function(event) {
        let formValido = true;

        // Itera sobre todos os campos obrigatórios
        $(this).find(':input[required]').each(function() {
            if ($(this).val().trim() === '') {
                // Adiciona a classe de erro do Bootstrap 5 para campos vazios
                $(this).addClass('is-invalid').removeClass('is-valid');
                formValido = false;
            } else {
                $(this).addClass('is-valid').removeClass('is-invalid');
            }
        });

        // Revalida o email
        if (!validarEmail($('#email').val(), $('#email'))) {
            formValido = false;
        }

        // Se o formulário não for válido, impede o envio
        if (!formValido) {
            event.preventDefault();
            event.stopPropagation();
            alert('Por favor, preencha todos os campos obrigatórios e verifique o formato do e-mail.');
        } else {
            // Ação de sucesso (opcional, apenas para mostrar que a validação passou)
            alert('Validação JQuery/Bootstrap concluída! Formulário pronto para ser enviado.');
        }
    });

    // Função auxiliar para aplicar estilos de validação do Bootstrap 5
    function aplicarFeedback(elemento, valido, mensagem) {
        elemento.removeClass('is-invalid is-valid');
        if (valido) {
            elemento.addClass('is-valid');
            elemento.next('.invalid-feedback').remove(); // Remove mensagem de erro se estiver OK
        } else {
            elemento.addClass('is-invalid');
            
            // Adiciona a div de feedback se ainda não existir
            if (elemento.next('.invalid-feedback').length === 0) {
                 elemento.after('<div class="invalid-feedback">' + mensagem + '</div>');
            }
        }
    }
    
    // Função principal de validação de e-mail usando a Regex
    function validarEmail(email, elemento) {
        if (email.trim() === '') {
            aplicarFeedback(elemento, false, 'O e-mail é obrigatório.');
            return false;
        }
        if (!emailRegex.test(email)) {
            aplicarFeedback(elemento, false, 'O formato do e-mail é inválido.');
            return false;
        }
        aplicarFeedback(elemento, true, '');
        return true;
    }
});