import { state } from './state.js';

const beanCountElement = document.querySelector('#bean-count');

export function render() {
    beanCountElement.textContent = state.beans;
}