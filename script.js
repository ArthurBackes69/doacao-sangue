const form = document.getElementById("formDoacao");
const mensagem = document.getElementById("mensagem");
const lista = document.getElementById("listaDoadores");

let doadores = [];


const campoTelefone = document.getElementById("telefone");

campoTelefone.addEventListener("input", () => {
    campoTelefone.value = campoTelefone.value.replace(/\D/g, "");
});

form.addEventListener("submit", function (e) {
    e.preventDefault();

    mensagem.textContent = "";

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const idade = Number(document.getElementById("idade").value);
    const peso = Number(document.getElementById("peso").value);
    const tipoSanguineo = document.getElementById("tipoSanguineo").value;
    const telefone = document.getElementById("telefone").value.trim();
    const cidade = document.getElementById("cidade").value.trim();
    const estado = document.getElementById("estado").value.trim();

    

    if (!nome.includes(" ")) {
        return erro("Informe nome e sobrenome.");
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailValido.test(email)) {
        return erro("Email inválido.");
    }

    if (isNaN(idade) || idade < 16) {
        return erro("Idade mínima é 16 anos.");
    }

    if (isNaN(peso) || peso < 50) {
        return erro("Peso mínimo é 50kg.");
    }

    if (tipoSanguineo === "") {
        return erro("Selecione o tipo sanguíneo.");
    }

    
    const telefoneValido = /^\d+$/;
    if (!telefoneValido.test(telefone)) {
        return erro("Telefone deve conter apenas números.");
    }

    if (!cidade || !estado) {
        return erro("Preencha todos os campos.");
    }

   
    const doador = {
        nome,
        email,
        idade,
        peso,
        tipoSanguineo,
        telefone,
        cidade,
        estado
    };

    doadores.push(doador);

    console.log(doadores);

    mostrarNaTela();

    form.reset();
    mensagem.style.color = "green";
    mensagem.textContent = "Cadastro realizado com sucesso!";
});


function erro(msg) {
    mensagem.style.color = "red";
    mensagem.textContent = msg;
}


function mostrarNaTela() {
    lista.innerHTML = "";

    doadores.forEach((d) => {
        const item = document.createElement("li");
        item.textContent = `${d.nome} - ${d.tipoSanguineo}`;
        lista.appendChild(item);
    });
}