'use strict';
const element = id => document.getElementById(id);
const shot = element('shot');
const slides = [
  {
    image: 'sunset', alt: shot.alt,
    location: element('location').textContent,
    mode: element('mode').textContent,
    heading: element('heading').textContent,
    description: element('description').textContent,
  },
  {
    image: 'snow', alt: 'A hatchet and its adjustable pivot control at Snow Ridge.',
    location: 'Snow Ridge', mode: 'Pro mode · Hatchet',
    heading: 'Control the spin.',
    description: 'Move the pivot along the handle to change the arc of your throw. Get the cutting edge to the target first. A mistimed throw can bounce straight off the wood.',
  },
  {
    image: 'mist', alt: 'A dart facing the target in Mist Valley with a loft slider below.',
    location: 'Mist Valley', mode: 'Pro mode · Dart',
    heading: 'Go the distance.',
    description: 'Some targets are 30 metres away. Try a dart for a steadier flight and adjust its loft to reach the board. A dart bullseye earns two points.',
  },
];
let current = 0;
function change(step) {
  current = (current + step + slides.length) % slides.length;
  const slide = slides[current];
  shot.src = './assets/' + slide.image + '.jpg';
  shot.alt = slide.alt;
  for (const id of ['location','mode','heading','description']) element(id).textContent = slide[id];
  element('number').textContent = String(current + 1).padStart(2, '0');
}
const controls = document.querySelector('.switch');
controls.hidden = false;
controls.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', () => change(Number(button.dataset.step)));
});
controls.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    change(event.key === 'ArrowRight' ? 1 : -1);
  }
});
