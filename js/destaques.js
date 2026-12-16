const carrossel = document.querySelector('.show');
const slides = carrossel.querySelectorAll('.slide');
const contador = carrossel.querySelector('.controls span');
const reduzirMovimento = matchMedia('(prefers-reduced-motion: reduce)');
let atual = 0;
let temporizador;
let mouseSobre = false;

function agendar() {
  clearTimeout(temporizador);
  const pausado = mouseSobre || document.hidden || reduzirMovimento.matches ||
    carrossel.querySelector(':focus-visible');
  slides[0].parentElement.setAttribute('aria-live', pausado ? 'polite' : 'off');
  if (!pausado) temporizador = setTimeout(() => trocar(1), 5000);
}

function trocar(passo) {
  slides[atual].hidden = true;
  atual = (atual + passo + slides.length) % slides.length;
  slides[atual].hidden = false;
  contador.textContent = `${atual + 1} / ${slides.length}`;
  agendar();
}

carrossel.querySelectorAll('.controls button').forEach((botao, indice) => {
  botao.addEventListener('click', () => trocar(indice ? 1 : -1));
});
carrossel.addEventListener('pointerenter', evento => {
  mouseSobre = evento.pointerType === 'mouse';
  agendar();
});
carrossel.addEventListener('pointerleave', () => {
  mouseSobre = false;
  agendar();
});
carrossel.addEventListener('focusin', agendar);
carrossel.addEventListener('focusout', () => queueMicrotask(agendar));
document.addEventListener('visibilitychange', agendar);
reduzirMovimento.addEventListener('change', agendar);
agendar();
