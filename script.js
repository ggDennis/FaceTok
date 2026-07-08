const formulario = document.getElementById("formlogin");

const email = document.getElementById("email");
const senha = document.getElementById("senha");

const mensagemEmail = document.getElementById("mensagemEmail");
const mensagemSenha = document.getElementById("mensagemSenha");
const mensagemFinal = document.getElementById("mensagemFinal");

function validarEmail(){
    const valorEmail = email.value.trim();

    if(!valorEmail.includes("@") || !valorEmail.includes(".")) {
        mensagemEmail.textContent = "Digite um e-mail válido";
        mensagemEmail.className = "mensagem erro";
        return false;
    }
    mensagemEmail.textContent = "E-mail válido";
    mensagemEmail.className = "mensagem sucesso";
    return true;
}


function validarSenha(){
    const valorSenha = senha.value;

    const tamanhoValido = valorSenha.length >= 8;
    const temMaiuscula = /[A-Z]/.test(valorSenha);
    const temNumero = /[0-9]/.test(valorSenha);

    if (!tamanhoValido || !temMaiuscula || !temNumero) {
        mensagemSenha.textContent =
            "A senha deve ter 8 caracteres, uma letra maiuscula e um numero.";
        mensagemSenha.className = "mensagem erro";
        return false;
    }
    mensagemSenha.textContent = "Senha Valida";
    mensagemSenha.className = "mensagem sucesso";
    return true;
}

email.addEventListener("focus", function(){
    mensagemEmail.textContent = "Use o formato nome@dominio.com";
    mensagemEmail.className = "mensagem";
});

senha.addEventListener("focus", function(){
    mensagemSenha.textContent = "Use 8 caracteres, uma maiuscula e um numero.";
    mensagemSenha.className = "mensagem";
});

email.addEventListener("input", validarEmail);
senha.addEventListener("input", validarSenha);

email.addEventListener("blur", validarEmail);
senha.addEventListener("blur", validarSenha);

formulario.addEventListener("submit", function (evento){
    evento.preventDefault();

    const emailOk = validarEmail();
    const senhaOk = validarSenha();

    if(emailOk && senhaOk){
        mensagemFinal.textContent = "Login validado com sucesso!";
        mensagemFinal.className = "sucesso";
    } 
    else {
        mensagemFinal.textContent = "corrija os campos antes de entrar.";
        mensagemFinal.className = "erro";
    }
});



