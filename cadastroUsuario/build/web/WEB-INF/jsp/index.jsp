<%@page contentType="text/html" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
    <title>Formulário de Cadastro</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
</head>
<body class="bg-light">

<div class="container py-5">
    <div class="row justify-content-center">
        <div class="col-lg-10 col-xl-8">
            <div class="card shadow-lg p-4 p-md-5">
                
                <h1 class="text-center mb-4">Formulário de Cadastro</h1>
                
                <form action="cadastro" method="post" class="needs-validation" novalidate>
                    
                    <h5 class="mb-3 mt-3 text-primary">Informações Pessoais</h5>
                    <hr>
                    
                    <div class="row g-3 mb-3">
                        <div class="col-md-6">
                            <label for="nome" class="form-label">Nome:</label>
                            <input type="text" class="form-control" id="nome" name="nome" placeholder="Nome" required>
                            <div class="invalid-feedback">O nome é obrigatório.</div>
                        </div>
                        <div class="col-md-6">
                            <label for="sobrenome" class="form-label">Sobrenome:</label>
                            <input type="text" class="form-control" id="sobrenome" name="sobrenome" placeholder="Sobrenome" required>
                            <div class="invalid-feedback">O sobrenome é obrigatório.</div>
                        </div>
                    </div>
                    
                    <div class="mb-3">
                        <label for="email" class="form-label">Email:</label>
                        <input type="email" class="form-control" id="email" name="email" placeholder="seu.email@exemplo.com" required>
                        <div class="invalid-feedback">O email deve ser válido.</div>
                    </div>
                    
                    <div class="mb-4">
                        <label for="senha" class="form-label">Senha:</label>
                        <input type="password" class="form-control" id="senha" name="senha" placeholder="Mínimo 8 caracteres" required>
                        <div class="invalid-feedback">A senha é obrigatória.</div>
                    </div>

                    <h5 class="mb-3 mt-4 text-primary">Endereço</h5>
                    <hr>
                    
                    <div class="row g-3 mb-3">
                        <div class="col-md-4">
                            <label for="cep" class="form-label">CEP:</label>
                            <input type="text" class="form-control" id="cep" name="cep" maxlength="8" placeholder="CEP (8 dígitos)" required>
                            <div class="invalid-feedback">O CEP é obrigatório.</div>
                        </div>
                        <div class="col-md-8">
                            <label for="rua" class="form-label">Rua:</label>
                            <input type="text" class="form-control" id="rua" name="rua" required>
                            <div class="invalid-feedback">A rua é obrigatória.</div>
                        </div>
                    </div>
                    
                    <div class="row g-3 mb-3">
                        <div class="col-md-5">
                            <label for="bairro" class="form-label">Bairro:</label>
                            <input type="text" class="form-control" id="bairro" name="bairro" required>
                            <div class="invalid-feedback">O bairro é obrigatório.</div>
                        </div>
                        <div class="col-md-5">
                            <label for="cidade" class="form-label">Cidade:</label>
                            <input type="text" class="form-control" id="cidade" name="cidade" required>
                            <div class="invalid-feedback">A cidade é obrigatória.</div>
                        </div>
                        <div class="col-md-2">
                            <label for="estado" class="form-label">Estado:</label>
                            <input type="text" class="form-control" id="estado" name="estado" maxlength="2" required>
                            <div class="invalid-feedback">O estado é obrigatório.</div>
                        </div>
                    </div>
                    
                    <div class="row g-3 mb-4">
                        <div class="col-md-4">
                            <label for="numero" class="form-label">Número:</label>
                            <input type="text" class="form-control" id="numero" name="numero" required>
                            <div class="invalid-feedback">O número é obrigatório.</div>
                        </div>
                        <div class="col-md-8">
                            <label for="complemento" class="form-label">Complemento (Opcional):</label>
                            <input type="text" class="form-control" id="complemento" name="complemento">
                        </div>
                    </div>

                    <div class="d-grid">
                        <button class="btn btn-success btn-lg" type="submit">Cadastrar Usuário</button>
                    </div>

                </form>

            </div>
        </div>
    </div>
</div>