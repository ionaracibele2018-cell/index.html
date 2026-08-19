const SENHA_DONO = "D'casa20034aluguel";

const NUMERO_WHATSAPP = "558496114641";

const produtos = {};


/* =========================================
   CABINE DO DONO
========================================= */

function abrirCabine() {

    document
        .getElementById("modalLogin")
        .classList.add("ativo");

    document
        .getElementById("senhaDono")
        .value = "";

    document
        .getElementById("mensagemErro")
        .textContent = "";

}


function fecharCabine() {

    document
        .getElementById("modalLogin")
        .classList.remove("ativo");

}


/* =========================================
   LOGIN
========================================= */

function entrarCabine() {

    const senha =
        document.getElementById("senhaDono").value;

    if (senha === SENHA_DONO) {

        fecharCabine();

        document
            .getElementById("modalAdmin")
            .classList.add("ativo");

        carregarProdutos();

        carregarProduto();

    } else {

        document
            .getElementById("mensagemErro")
            .textContent =
            "Senha incorreta.";

    }

}


document
    .getElementById("senhaDono")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            entrarCabine();

        }

    });


/* =========================================
   FECHAR ADMIN
========================================= */

function fecharAdmin() {

    document
        .getElementById("modalAdmin")
        .classList.remove("ativo");

}


function sairCabine() {

    fecharAdmin();

}


/* =========================================
   LER PRODUTOS DO HTML
========================================= */

function carregarProdutos() {

    const cards =
        document.querySelectorAll(".produto");

    if (cards.length > 300) {

        alert(
            "O catálogo permite no máximo 300 produtos."
        );

        return;

    }


    cards.forEach(card => {

        const id =
            card.dataset.id;

        const nome =
            card.querySelector("h3")
                .textContent
                .trim();

        const descricao =
            card.querySelector("p")
                .textContent
                .trim();

        const precoTexto =
            card.querySelector(
                ".produto-preco"
            )
            .textContent;

        const preco =
            Number(
                precoTexto
                    .replace("R$", "")
                    .replace(/\./g, "")
                    .replace(",", ".")
                    .trim()
            );


        produtos[id] = {

            nome: nome,

            preco: preco,

            descricao: descricao

        };

    });


    atualizarLista();

}


/* =========================================
   ATUALIZAR SELECT
========================================= */

function atualizarLista() {

    const select =
        document.getElementById(
            "produtoSelecionado"
        );

    select.innerHTML = "";


    Object.keys(produtos).forEach(id => {

        const option =
            document.createElement("option");

        option.value = id;

        option.textContent =
            `${id} - ${produtos[id].nome}`;

        select.appendChild(option);

    });

}


/* =========================================
   CARREGAR PRODUTO
========================================= */

function carregarProduto() {

    const select =
        document.getElementById(
            "produtoSelecionado"
        );

    const id = select.value;

    const produto = produtos[id];

    if (!produto) return;


    document.getElementById(
        "nomeEditar"
    ).value = produto.nome;


    document.getElementById(
        "precoEditar"
    ).value = produto.preco;


    document.getElementById(
        "descricaoEditar"
    ).value = produto.descricao;

}


document
    .getElementById("produtoSelecionado")
    .addEventListener(
        "change",
        carregarProduto
    );


/* =========================================
   SALVAR ALTERAÇÕES
========================================= */

function salvarProduto() {

    const id =
        document.getElementById(
            "produtoSelecionado"
        ).value;


    const produto = produtos[id];

    if (!produto) return;


    const nome =
        document.getElementById(
            "nomeEditar"
        ).value.trim();


    const preco =
        Number(
            document.getElementById(
                "precoEditar"
            ).value
        );


    const descricao =
        document.getElementById(
            "descricaoEditar"
        ).value.trim();


    if (!nome) {

        alert(
            "Digite o nome do produto."
        );

        return;

    }


    if (preco < 0 || isNaN(preco)) {

        alert(
            "Digite um preço válido."
        );

        return;

    }


    produto.nome = nome;

    produto.preco = preco;

    produto.descricao = descricao;


    const card =
        document.querySelector(
            `.produto[data-id="${id}"]`
        );


    if (card) {

        card.querySelector("h3")
            .textContent = nome;


        card.querySelector("p")
            .textContent = descricao;


        card.querySelector(
            ".produto-preco"
        )
        .textContent =
            preco.toLocaleString(
                "pt-BR",
                {
                    style: "currency",
                    currency: "BRL"
                }
            );


        /* Atualiza o botão
           com o novo nome */

        const botao =
            card.querySelector(
                ".btn-interesse"
            );


        botao.setAttribute(
            "onclick",
            `interesse('${nome.replace(/'/g, "\\'")}')`
        );

    }


    atualizarLista();


    document.getElementById(
        "produtoSelecionado"
    ).value = id;


    alert(
        "Alterações salvas com sucesso!"
    );

}


/* =========================================
   WHATSAPP
========================================= */

function interesse(nomeProduto) {

    const mensagem =
        `Olá! Tenho interesse em alugar o produto "${nomeProduto}". Gostaria de saber mais informações, disponibilidade e valor.`;


    const link =
        `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagem)}`;


    window.open(
        link,
        "_blank"
    );

}