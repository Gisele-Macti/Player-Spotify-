let musicas = [
    {
        titulo: 'Primeira Música', artista: 'A definir', src: 'audio/New Orleans.mp3', img: 'img/mazzu.jpg'
    },
    {
        titulo: 'Segunda Música', artista: '2º definir', src: 'audio/Reed Mathis.mp3', img: 'img/azul.jpg'
    },
    {
        titulo: 'Terceira Música', artista: '3º definir', src: 'audio/New Orleans.mp3', img: 'img/mazzu.jpg'
    },
    {
        titulo: 'N outras músicas', artista: 'n definir', src: 'audio/Reed Mathis.mp3', img: 'img/azul.jpg'
    }
];


let musica = document.querySelector('audio');
let indexMusica = 0;
let imagem = document.querySelector('img');
let nomeMusica = document.querySelector('.descricao h2');
let nomeArtista = document.querySelector('.descricao i');
let duracaoMusica = document.querySelector('.fim');

renderizarMusica(indexMusica);

//duracaoMusica.textContent = segundosParaMinutos(Math.floor(musica.duration)); essta linha foi jogada para baixo e deixou de existir aqui
// Eventos:
document.querySelector('.botao-play').addEventListener('click', tocarMusica);
document.querySelector('.botao-pause').addEventListener('click', pausarMusica);

musica.addEventListener('timeupdate', atualizarBarra)

document.querySelector('.anterior').addEventListener('click', () => {
    indexMusica = (indexMusica - 1 + musicas.length) % musicas.length;
    renderizarMusica(indexMusica);
});

document.querySelector('.proxima').addEventListener('click', () => {
    indexMusica = (indexMusica + 1) % musicas.length;
    renderizarMusica(indexMusica);
});


//**** */
//Funções:
function renderizarMusica(index) {
    musica.setAttribute('src', musicas[index].src);
    musica.addEventListener('loadeddata', () => {
        imagem.setAttribute('src', musicas[index].img);
        nomeMusica.textContent = musicas[index].titulo;
        nomeArtista.textContent = musicas[index].artista;
        duracaoMusica.textContent = segundosParaMinutos(Math.floor(musica.duration));
    });
}

function tocarMusica() {
    musica.play();
    document.querySelector('.botao-pause').style.display = 'block';
    document.querySelector('.botao-play').style.display = 'none';
}

function pausarMusica() {
    musica.pause();
    document.querySelector('.botao-pause').style.display = 'none';
    document.querySelector('.botao-play').style.display = 'block';
}

function atualizarBarra() {
    let barra = document.querySelector('progress');
    barra.style.width = (musica.currentTime / musica.duration) * 100 + '%';
    let tempoDecorrido = document.querySelector('.inicio');
    tempoDecorrido.textContent = segundosParaMinutos(Math.floor(musica.currentTime));
}

function segundosParaMinutos(segundos) {
    let campoMinutos = Math.floor(segundos / 60);
    let campoSegundos = segundos % 60;
    if (campoSegundos < 10) {
        campoSegundos = '0' + campoSegundos;
    }
    return campoMinutos + ':' + campoSegundos;
}
//PLAYER BÁSICO FINALIZADO!!!!//