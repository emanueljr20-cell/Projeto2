const API_URL = "https://crudcrud.com/api/9975f5e46b6a4eca8a126ae66b2f806c/clientes"

const form = document.getElementById("cliente-form");
const listaClientes = document.getElementById("lista-clientes");

// 🔹 LISTAR CLIENTES (GET)
async function listarClientes() {
    listaClientes.innerHTML = "";

    try {
        const response = await fetch(API_URL);
        const clientes = await response.json();

        clientes.forEach(cliente => {
            adicionarClienteNaTela(cliente);
        });
    } catch (erro) {
        console.error("Erro ao buscar clientes:", erro);
    }
}

// 🔹 CADASTRAR CLIENTE (POST)
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    const novoCliente = { nome, email };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(novoCliente)
        });

        const clienteCriado = await response.json();
        adicionarClienteNaTela(clienteCriado);

        form.reset();
    } catch (erro) {
        console.error("Erro ao cadastrar cliente:", erro);
    }
});

// 🔹 EXCLUIR CLIENTE (DELETE)
async function excluirCliente(id, elementoLi) {
    try {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        elementoLi.remove();
    } catch (erro) {
        console.error("Erro ao excluir cliente:", erro);
    }
}

// 🔹 ADICIONAR CLIENTE NA TELA
function adicionarClienteNaTela(cliente) {
    const li = document.createElement("li");
    li.textContent = `${cliente.nome} - ${cliente.email}`;

    const btnExcluir = document.createElement("button");
    btnExcluir.textContent = "Excluir";
    btnExcluir.classList.add("delete-btn");

    btnExcluir.addEventListener("click", () => {
        excluirCliente(cliente._id, li);
    });

    li.appendChild(btnExcluir);
    listaClientes.appendChild(li);
}

// 🔹 Carregar clientes ao abrir a página
document.addEventListener("DOMContentLoaded", listarClientes);
