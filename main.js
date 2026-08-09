document.addEventListener('DOMContentLoaded', function () {
    const produtos = document.querySelectorAll('.produto');
    const botoes = document.querySelectorAll('.produto__botao');
    const mensagem = document.getElementById('mensagem');

    botoes.forEach(function (botao) {
        botao.addEventListener('click', function () {
            const produtoAtual = botao.closest('.produto');
            const nomeProduto = produtoAtual.querySelector('.produto__nome').textContent;

            produtos.forEach(function (produto) {
                produto.classList.remove('produto--selecionado');
            });

            botoes.forEach(function (item) {
                item.classList.remove('produto__botao--ativo');
                item.textContent = 'Selecionar';
            });

            produtoAtual.classList.add('produto--selecionado');
            botao.classList.add('produto__botao--ativo');
            botao.textContent = 'Selecionado';

            mensagem.textContent = nomeProduto + ' selecionado para o projeto.';
        });
    });
});
