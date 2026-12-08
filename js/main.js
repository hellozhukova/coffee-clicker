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