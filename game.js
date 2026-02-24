
const game_box = document.querySelector('.game_box')

function init_fields() {
    for (let i = 0; i < 45; i++) {
        const field = document.createElement('div')
        field.className = "game_field"
        game_box.appendChild(field)
    }
}

init_fields()

const music = document.getElementById('bgMusic');
const btn = document.getElementById('musicToggle');
let isPlaying = false;

btn.addEventListener('click', () => {
    if (isPlaying) {
        music.pause();
        btn.textContent = '🔇 Выкл';
    } else {
        music.play();
        btn.textContent = '🔊 Вкл';
    }
    isPlaying = !isPlaying;
});