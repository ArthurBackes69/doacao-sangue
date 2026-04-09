const form = document.getElementById("formDoacao");
const mensagem = document.getElementById("mensagem");
const lista = document.getElementById("listaDoadores");

let doadores = [];

const campoTelefone = document.getElementById("telefone");

campoTelefone.addEventListener("input", () => {
    let valor = campoTelefone.value.replace(/\D/g, "");

    valor = valor.substring(0, 11);

    if (valor.length > 10) {
        valor = valor.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
    } else if (valor.length > 6) {
        valor = valor.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
    } else if (valor.length > 2) {
        valor = valor.replace(/(\d{2})(\d{0,5})/, "($1) $2");
    } else {
        valor = valor.replace(/(\d*)/, "($1");
    }

    campoTelefone.value = valor;
});

form.addEventListener("submit", function (e) {
    e.preventDefault();

    mensagem.textContent = "";

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const idade = Number(document.getElementById("idade").value);
    const peso = Number(document.getElementById("peso").value);
    const tipoSanguineo = document.getElementById("tipoSanguineo").value;
    const telefone = document.getElementById("telefone").value.replace(/\D/g, "");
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

    const telefoneValido = /^\d{10,11}$/;
    if (!telefoneValido.test(telefone)) {
        return erro("Telefone inválido. Use DDD + número.");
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