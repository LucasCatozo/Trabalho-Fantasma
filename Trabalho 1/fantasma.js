// Pegar o canvas
const canvas = document.getElementById('jogo');
const ctx = canvas.getContext('2d');

// Posição do fantasminha
let fantasma = {
    x: 200,
    y: 200,
    tamanho: 32,
    direcao: 'direita'
};

// Carregar as imagens do fantasminha
const imagens = {};
imagens.direita = new Image();
imagens.esquerda = new Image();
imagens.cima = new Image();
imagens.baixo = new Image();

// IMPORTANTE: Coloque os arquivos de imagem na mesma pasta!
imagens.direita.src = 'fantasma_direita.png';
imagens.esquerda.src = 'fantasma_esquerda.png';
imagens.cima.src = 'fantasma_cima.png';
imagens.baixo.src = 'fantasma_baixo.png';

// Função para desenhar o fantasminha
function desenhar() {
    // Limpar a tela (pintar de preto)
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Desenhar o fantasminha na direção atual
    const imagemAtual = imagens[fantasma.direcao];
    if (imagemAtual.complete) {
        ctx.drawImage(
            imagemAtual, 
            fantasma.x - fantasma.tamanho/2, 
            fantasma.y - fantasma.tamanho/2, 
            fantasma.tamanho, 
            fantasma.tamanho
        );
    }
}

// Função para mover sozinho
function moverFantasma() {
    const velocidade = 4;

    if (fantasma.direcao === 'direita') {
        if (fantasma.x + fantasma.tamanho/2 < canvas.width) {
            fantasma.x += velocidade;
        }
    } else if (fantasma.direcao === 'esquerda') {
        if (fantasma.x - fantasma.tamanho/2 > 0) {
            fantasma.x -= velocidade;
        }
    } else if (fantasma.direcao === 'cima') {
        if (fantasma.y - fantasma.tamanho/2 > 0) {
            fantasma.y -= velocidade;
        }
    } else if (fantasma.direcao === 'baixo') {
        if (fantasma.y + fantasma.tamanho/2 < canvas.height) {
            fantasma.y += velocidade;
        }
    }

    desenhar();
}

window.addEventListener('keydown', (e) => {
    if (e.key === "ArrowRight") fantasma.direcao = 'direita';
    if (e.key === "ArrowLeft")  fantasma.direcao = 'esquerda';
    if (e.key === "ArrowUp")    fantasma.direcao = 'cima';
    if (e.key === "ArrowDown")  fantasma.direcao = 'baixo';
    fantasma.direcao = direcoes[Math.floor(Math.random() * direcoes.length)];
});

// Loop do jogo
function loop() {
    moverFantasma();
    desenhar();
    requestAnimationFrame(loop);
}

// Iniciar o jogo
window.addEventListener('load', function() {
    desenhar();
    loop();
});