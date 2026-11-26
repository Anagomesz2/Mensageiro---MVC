async function carregarMensagens() {
    try {
        const resposta = await fetch("/mensagens");
        if (!resposta.ok) throw new Error("Falha ao carregar mensagens");

        const mensagens = await resposta.json();

        lista.replaceChildren();

        if (mensagens.length === 0) {
            const itemVazio = document.createElement("li");
            itemVazio.textContent = "Nenhuma mensagem enviada ainda. Seja o primeiro!";
            itemVazio.style.textAlign = "center";
            itemVazio.style.color = "#888";
            lista.append(itemVazio);
            return;
        }

    } catch (erro) {
        console.error(erro);
        if (aviso) {
            aviso.textContent = "Erro ao carregar mensagens.";
        }
    }
}