import { state } from './state.js';
import { buildings } from './buildings.js';

export function getBeansPerSecond() {
    const total = 0;

    for (const building of buildings) {
        total = state.owned[building.id] * building.getBeansPerSecond;
    }

    return total;
}