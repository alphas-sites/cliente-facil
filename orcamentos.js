// =================================
// CLIENTE FÁCIL - ORÇAMENTOS
// =================================

let orcamentos = JSON.parse(localStorage.getItem("orcamentos")) || [];

function salvarOrcamento(){

    let cliente = document.getElementById("clienteOrcamento").value;
    let descricao = document.getElementById("descricaoOrcamento").value;
    let valor = document.getElementById("valorOrcamento").value;

    if(cliente === "" || descricao === "" || valor === ""){

        alert("Preencha todos os campos!");
        return;

    }

    let orcamento = {

        cliente: cliente,
        descricao: descricao,
        valor: valor,
        data: new Date().toLocaleDateString()

    };

    orcamentos.push(orcamento);

    localStorage.setItem(
        "orcamentos",
        JSON.stringify(orcamentos)
    );

    mostrarOrcamentos();

    limparOrcamento();

    alert("Orçamento criado com sucesso!");

}

function mostrarOrcamentos(){

    let lista = document.getElementById("listaOrcamentos");

    lista.innerHTML = "";

    orcamentos.forEach(function(item){

        let li = document.createElement("li");

        li.innerHTML = `
        <strong>${item.cliente}</strong><br>
        📝 ${item.descricao}<br>
        💰 R$ ${item.valor}<br>
        📅 ${item.data}
        `;

        lista.appendChild(li);

    });

}

function limparOrcamento(){

    document.getElementById("clienteOrcamento").value = "";
    document.getElementById("descricaoOrcamento").value = "";
    document.getElementById("valorOrcamento").value = "";

}

mostrarOrcamentos();
