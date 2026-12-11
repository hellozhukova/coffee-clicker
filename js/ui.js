import { state } from './state.js';
import { buildings } from './buildings.js';
import { getBeansPerSecond } from './economy.js';

const beanCountElement = document.querySelector('#bean-count');
const beansPerSecondElement = document.querySelector('#beans-per-second');
const shopListElement = document.querySelector('#shop-list');
const shopElements = {};

export function createShop(onBuy) {
    for (const building of buildings) {
        const button = document.createElement('button');
        button.type = 'button';
        button.classList.add('shop-item');

        button.addEventListener('click', () => onBuy(building));

        const nameElement = document.createElement('span');
        nameElement.classList.add('shop-item-name');
        nameElement.textContent = building.name;

        const costElement = document.createElement('span');
        costElement.classList.add('shop-item-cost');

        const ownedElement = document.createElement('span');
        ownedElement.classList.add('shop-item-owned');

        button.append(nameElement, costElement, ownedElement);
        shopListElement.append(button);

        shopElements[building.id] = {
            button: button,
            costElement: costElement,
            ownedElement: ownedElement,
        };
    }
}

// Render
export function render() {
    beanCountElement.textContent = Math.floor(state.beans);
    beansPerSecondElement.textContent = getBeansPerSecond().toFixed(1);

    for (const building of buildings) {
        const elements = shopElements[building.id];

        elements.costElement.textContent = `${building.cost} beans`;
        elements.ownedElement.textContent = state.owned[building.id];
        elements.button.disabled = state.beans < building.cost;
    }
}