
//====== SELEÇÃO DOS ELEMENTOS ======//

const titulo = document.getElementById("titulo-principal");
const subtitulo = document.querySelector("#subtitulo");
const campoBusca = document.querySelector("#campo-busca");
const filtroArea = document.querySelector("#filtro-area");
const mensagem = document.querySelector("#mensagem");
const lista = document.querySelector("#lista-cursos");
const formulario = document.querySelector("#form-cadastro");
const btnTema = document.querySelector("#btn-tema");
const btnLimpar = document.querySelector("#btn-limpar");


//====== FUNÇÃO PARA MOSTRAR MENSAGENS ======//

function mostrarMensagem(texto, tipo = "info") {
    mensagem.textContent = texto;

    mensagem.classList.remove(
        "mensagem--sucesso",
        "mensagem--erro"
    );

    if (tipo === "sucesso") {
        mensagem.classList.add("mensagem--sucesso");
    }
    else if (tipo === "erro") {
        mensagem.classList.add("mensagem--erro");
    }
}


//====== ALTERAÇÃO INICIAL DO CONTEÚDO ======//

titulo.textContent = "Cursos de Tecnologia";
mostrarMensagem("Bem-vindos ao painel!");


//====== ALTERNAR TEMA ======//

btnTema.addEventListener("click", () => {

    document.body.classList.toggle("tema-alternativo");

    const ativo = document.body.classList.contains("tema-alternativo");

    mostrarMensagem(
        ativo ? "Destaque ativado." : "Destaque desativado."
    );
});


//====== EVENTOS DOS BOTÕES DOS CARDS ======//

lista.addEventListener("click", (event) => {

    const btn = event.target.closest("button");

    if (!btn || !lista.contains(btn)) {
        return;
    }

    const cartao = btn.closest(".card-curso");

    if (btn.dataset.acao === "detalhes") {

        const detalhes = cartao.querySelector(".detalhes-ocultos");

        detalhes.classList.toggle("oculto");
        cartao.classList.toggle("expandido");

        btn.textContent = detalhes.classList.contains("oculto")
            ? "Ver detalhes"
            : "Ocultar detalhes";
    }

    if (btn.dataset.acao === "remover") {

        const nome = cartao.querySelector("h2").textContent;

        cartao.remove();

        mostrarMensagem(`Curso "${nome}" removido.`, "sucesso");
    }

});


//====== FUNÇÃO PARA APLICAR FILTROS ======//

function aplicarFiltros() {

    const termo = campoBusca.value.trim().toLowerCase();
    const area = filtroArea.value;

    const cards = lista.querySelectorAll(".card-curso");

    let visiveis = 0;

    cards.forEach((card) => {

        const nome = card.querySelector("h2").textContent.toLowerCase();

        const combinaNome = nome.includes(termo);

        const combinaArea = area === "todos" || card.dataset.area === area;

        const mostrar = combinaNome && combinaArea;

        card.classList.toggle("oculto", !mostrar);

        if (mostrar) {
            visiveis++;
        }

    });

    mostrarMensagem(`${visiveis} curso(s) encontrado(s)`);

}


//====== EVENTOS DOS FILTROS ======//

campoBusca.addEventListener("input", aplicarFiltros);

filtroArea.addEventListener("change", aplicarFiltros);


//====== BOTÃO PARA LIMPAR FILTROS ======//

btnLimpar.addEventListener("click", () => {

    campoBusca.value = "";
    filtroArea.value = "todos";

    aplicarFiltros();

    mostrarMensagem("Filtros limpos.");
});


//====== CRIAR BOTÕES ======//

function criarBotao(texto, acao, variante) {

    const botao = document.createElement("button");

    botao.type = "button";
    botao.classList.add("botao", variante);
    botao.dataset.acao = acao;
    botao.textContent = texto;

    return botao;
}


//====== CRIAR CARDS ======//

function criarCard(nome, area) {

    const card = document.createElement("article");

    card.classList.add("card-curso");
    card.dataset.area = area;

    const tituloCard = document.createElement("h2");
    tituloCard.textContent = nome;

    const descricao = document.createElement("p");
    descricao.classList.add("descricao");
    descricao.textContent = "Curso cadastrado pelo formulário";

    const detalhes = document.createElement("p");
    detalhes.classList.add("detalhes-ocultos");
    detalhes.classList.add("oculto");
    detalhes.textContent = `Área: ${area}.`;

    card.append(
        tituloCard,
        descricao,
        criarBotao("Ver detalhes", "detalhes", "botao--principal"),
        detalhes,
        criarBotao("Remover", "remover", "botao--perigo")
    );

    return card;
}


//====== CADASTRAR CURSOS ======//

formulario.addEventListener("submit", (event) => {

    event.preventDefault();

    const campoNome = document.querySelector("#nome-curso");

    const nome = campoNome.value.trim();

    const area = document.querySelector("#area-curso").value;

    if (nome === "") {

        mostrarMensagem("Informe o nome do curso.", "erro");

        return;
    }

    lista.append(criarCard(nome, area));

    campoNome.value = "";

    aplicarFiltros();

    mostrarMensagem(`Curso "${nome}" cadastrado.`, "sucesso");

});
