const lampada = document.getElementById('lampada');
const ligar = document.getElementById('ligar');
const desligar = document.getElementById('desligar');
const quebrar = document.getElementById('quebrar');
const restaurar = document.getElementById('restaurar');
const statusLampada = document.getElementById('status-lampada');
const body = document.body;

let lampadaQuebrada = false;

const statusText = {
    ligada: "A lâmpada está ligada!",
    desligada: "A lâmpada está desligada.",
    quebrada: "A lâmpada quebrou! Restaure para continuar."
};

function setLampState(state) {
    lampada.className = 'lampada'; // Reseta as classes para reiniciar a animação

    switch (state) {
        case 'ligada':
            lampada.src = './img/ligada.jpg';
            body.style.background = 'linear-gradient(90deg, #fdfd96, #ffe66d)';
            setTimeout(() => lampada.classList.add('lampada-on'), 10);
            lampadaQuebrada = false;
            statusLampada.textContent = statusText.ligada;
            break;
        case 'desligada':
            lampada.src = './img/desligada.jpg';
            body.style.background = 'linear-gradient(90deg, #3b3b3b, #1a1a1a)';
            lampadaQuebrada = false;
            statusLampada.textContent = statusText.desligada;
            break;
        case 'quebrada':
            lampada.src = './img/quebrada.jpg';
            body.style.background = 'linear-gradient(90deg, #800000, #660000)';
            setTimeout(() => lampada.classList.add('lampada-broken'), 10);
            lampadaQuebrada = true;
            statusLampada.textContent = statusText.quebrada;
            break;
    }
}

ligar.addEventListener('click', () => {
    if (!lampadaQuebrada) {
        setLampState('ligada');
    }
});

desligar.addEventListener('click', () => {
    if (!lampadaQuebrada) {
        setLampState('desligada');
    }
});

quebrar.addEventListener('click', () => {
    setLampState('quebrada');
});

restaurar.addEventListener('click', () => {
    setLampState('desligada');
});

// Define o estado inicial quando a página carrega
document.addEventListener('DOMContentLoaded', () => {
    setLampState('desligada');
});
