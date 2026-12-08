import { buildings } from './buildings.js';

export const state = {
    beans: 0,
    beansPerClick: 1,
    owned: {},
};

for (const building of buildings) {
    state.owned[building.id] = 0;
}
