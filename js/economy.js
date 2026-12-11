import { state } from './state.js';
import { buildings } from './buildings.js';

export function getBeansPerSecond() {
    let total = 0;

    for (const building of buildings) {
        total += state.owned[building.id] * building.beansPerSecond;
    }

    return total;
}