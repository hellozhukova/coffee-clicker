import { state } from './state.js';
import { render, createShop } from './ui.js';
import { getBeansPerSecond } from './economy.js';

const gameName = 'Coffee Clicker';
console.log(`${gameName} is running`);

const espressoButton = document.querySelector('#espresso-button');

function handleEspressoClick() {
    state.beans += state.beansPerClick;
    render();
}

function buyBuilding(building) {
    if (state.beans < building.cost) {
        return;
    }

    state.beans -= building.cost;
    state.owned[building.id] += 1;
    render();
}

espressoButton.addEventListener('click', handleEspressoClick);

createShop(buyBuilding);

render();

let lastTime = performance.now();

function tick() {
    const now = performance.now();
    const secondsPassed = (now - lastTime) / 1000;
    lastTime = now;

    state.beans += getBeansPerSecond() * secondsPassed;
    render();
}

setInterval(tick, 100);