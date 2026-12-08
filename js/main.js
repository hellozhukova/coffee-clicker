import { state } from './state.js';
import { render } from './ui.js';

const gameName = 'Coffee Clicker';
console.log(`${gameName} is running`);

const espressoButton = document.querySelector('#espresso-button');

function handleEspressoClick() {
    state.beans += state.beansPerClick;
    render();
}

espressoButton.addEventListener('click', handleEspressoClick);

render();

import { buildings } from './buildings.js';

console.log('How many buildings:', buildings.length);
console.log('Second building:', buildings[1].name);
console.log('Last building costs:', buildings[buildings.length - 1].cost);

for (const building of buildings) {
    console.log(`${building.name} gives ${building.beansPerSecond} beans per second`);
}